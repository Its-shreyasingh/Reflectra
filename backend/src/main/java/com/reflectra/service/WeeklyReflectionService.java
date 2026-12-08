package com.reflectra.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.lowagie.text.Document;
import com.lowagie.text.Font;
import com.lowagie.text.FontFactory;
import com.lowagie.text.Paragraph;
import com.lowagie.text.pdf.PdfWriter;
import com.reflectra.config.ReflectraProperties;
import com.reflectra.domain.*;
import com.reflectra.dto.Dtos.WeeklyReflectionDto;
import com.reflectra.repository.*;
import com.reflectra.security.AesGcmEncryptionService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.HttpStatus;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.io.ByteArrayOutputStream;
import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.temporal.TemporalAdjusters;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
public class WeeklyReflectionService {
    private static final Logger log = LoggerFactory.getLogger(WeeklyReflectionService.class);
    private static final ZoneId IST = ZoneId.of("Asia/Kolkata");
    private static final TypeReference<List<String>> LIST_STRING = new TypeReference<>() {};

    private final WeeklyReflectionRepository reflectionRepository;
    private final UserRepository userRepository;
    private final UserConsentRepository consentRepository;
    private final UserSettingsRepository settingsRepository;
    private final JournalEntryRepository entryRepository;
    private final AesGcmEncryptionService encryptionService;
    private final ReflectraProperties properties;
    private final ObjectMapper objectMapper;
    private final ChatClient chatClient;

    public WeeklyReflectionService(
            WeeklyReflectionRepository reflectionRepository,
            UserRepository userRepository,
            UserConsentRepository consentRepository,
            UserSettingsRepository settingsRepository,
            JournalEntryRepository entryRepository,
            AesGcmEncryptionService encryptionService,
            ReflectraProperties properties,
            ObjectMapper objectMapper,
            ObjectProvider<ChatClient.Builder> chatClientBuilderProvider
    ) {
        this.reflectionRepository = reflectionRepository;
        this.userRepository = userRepository;
        this.consentRepository = consentRepository;
        this.settingsRepository = settingsRepository;
        this.entryRepository = entryRepository;
        this.encryptionService = encryptionService;
        this.properties = properties;
        this.objectMapper = objectMapper;
        ChatClient.Builder builder = chatClientBuilderProvider.getIfAvailable();
        this.chatClient = builder != null ? builder.build() : null;
    }

    /**
     * Scheduled every Sunday at 20:00 Asia/Kolkata.
     */
    @Scheduled(cron = "0 0 20 * * SUN", zone = "Asia/Kolkata")
    public void scheduledSundayReflections() {
        log.info("Running scheduled Sunday weekly reflection job (Asia/Kolkata)");
        for (User user : userRepository.findAll()) {
            try {
                generateForCurrentWeek(user.getId(), false);
            } catch (Exception ex) {
                log.debug("Skipped scheduled weekly reflection for user {}: {}", user.getId(), ex.getMessage());
            }
        }
    }

    @Transactional(readOnly = true)
    public List<WeeklyReflectionDto> listForUser(UUID userId) {
        return reflectionRepository.findByUserIdOrderByWeekStartDateDesc(userId)
                .stream()
                .map(this::toDto)
                .toList();
    }

    @Transactional
    public WeeklyReflectionDto generateForCurrentWeek(UUID userId, boolean throwOnIneligible) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        UserSettings settings = settingsRepository.findByUserId(userId).orElse(null);
        UserConsent consent = consentRepository.findByUserId(userId).orElse(null);

        if ((settings != null && settings.isPrivateMode()) || consent == null || !consent.isCloudAiConsent()) {
            if (throwOnIneligible) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Cloud AI consent is required and Private Mode must be off.");
            }
            return null;
        }
        if (!properties.getAi().isEnabled() || !properties.getAi().hasValidApiKey() || chatClient == null) {
            if (throwOnIneligible) {
                throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE, "Gemini API key is not configured.");
            }
            return null;
        }

        LocalDate today = LocalDate.now(IST);
        LocalDate weekStart = today.with(TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY));
        LocalDate weekEnd = weekStart.plusDays(6);

        var existing = reflectionRepository.findByUserIdAndWeekStartDate(userId, weekStart);
        if (existing.isPresent()) {
            return toDto(existing.get());
        }

        List<JournalEntry> weekEntries = entryRepository.findByUserIdAndCreatedAtAfterOrderByCreatedAtDesc(
                        userId,
                        weekStart.atStartOfDay(IST).toInstant()
                ).stream()
                .filter(e -> !e.isDraft())
                .toList();

        if (weekEntries.isEmpty()) {
            if (throwOnIneligible) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Write at least one journal entry this week first.");
            }
            return null;
        }

        StringBuilder joined = new StringBuilder();
        for (JournalEntry e : weekEntries) {
            joined.append("- [")
                    .append(e.getCreatedAt().atZone(IST).toLocalDate())
                    .append("] ")
                    .append(encryptionService.decrypt(e.getTitleEncrypted()))
                    .append(": ")
                    .append(encryptionService.decrypt(e.getContentEncrypted()))
                    .append("\n");
        }

        String prompt = """
                You are an empathetic personal reflection assistant.
                Based on the user's journal entries from this week (English, Hindi, or Hinglish), generate ONLY valid JSON:
                {
                  "emotionalOverview": "2-3 sentence warm overview of the week",
                  "commonThemes": ["theme1", "theme2"],
                  "positivePatterns": ["pattern1", "pattern2"],
                  "difficultMoments": ["moment1"],
                  "reflectionQuestions": ["question1", "question2"],
                  "supportiveSuggestions": ["suggestion1", "suggestion2"]
                }
                Do not include markdown fences. Do not diagnose conditions.
                Entries:
                """ + joined;

        try {
            String raw = chatClient.prompt().user(prompt).call().content();
            String cleaned = raw == null ? "{}" : raw.trim()
                    .replaceFirst("^```[a-zA-Z]*\\s*", "")
                    .replaceFirst("\\s*```$", "")
                    .trim();
            JsonNode node = objectMapper.readTree(cleaned);

            WeeklyReflection wr = new WeeklyReflection();
            wr.setUser(user);
            wr.setWeekStartDate(weekStart);
            wr.setWeekEndDate(weekEnd);
            wr.setEmotionalOverviewEncrypted(encryptionService.encrypt(node.path("emotionalOverview").asText("Weekly reflection summary.")));
            wr.setCommonThemesJson(objectMapper.writeValueAsString(readStringArray(node, "commonThemes")));
            wr.setPositivePatternsJson(objectMapper.writeValueAsString(readStringArray(node, "positivePatterns")));
            wr.setDifficultMomentsJson(objectMapper.writeValueAsString(readStringArray(node, "difficultMoments")));
            wr.setReflectionQuestionsJson(objectMapper.writeValueAsString(readStringArray(node, "reflectionQuestions")));
            wr.setSupportiveSuggestionsJson(objectMapper.writeValueAsString(readStringArray(node, "supportiveSuggestions")));
            wr.setEntryCount(weekEntries.size());
            wr.setModelUsed(properties.getAi().getTextModel());

            return toDto(reflectionRepository.save(wr));
        } catch (Exception ex) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE, "Gemini weekly reflection failed: " + ex.getMessage());
        }
    }

    @Transactional(readOnly = true)
    public byte[] generatePdf(UUID userId, UUID reflectionId) {
        WeeklyReflection wr = reflectionRepository.findByIdAndUserId(reflectionId, userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Weekly reflection not found"));
        WeeklyReflectionDto dto = toDto(wr);

        try (ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            Document doc = new Document();
            PdfWriter.getInstance(doc, out);
            doc.open();

            Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 18);
            Font headingFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 12);
            Font bodyFont = FontFactory.getFont(FontFactory.HELVETICA, 10.5f);

            doc.add(new Paragraph("Reflectra — Weekly Reflection Report", titleFont));
            doc.add(new Paragraph("Week: " + dto.weekStartDate() + " to " + dto.weekEndDate() + " (" + dto.entryCount() + " entries)", bodyFont));
            doc.add(new Paragraph(" "));

            doc.add(new Paragraph("Emotional Overview", headingFont));
            doc.add(new Paragraph(dto.emotionalOverview(), bodyFont));
            doc.add(new Paragraph(" "));

            addSection(doc, "Common Themes", dto.commonThemes(), headingFont, bodyFont);
            addSection(doc, "Positive Patterns", dto.positivePatterns(), headingFont, bodyFont);
            addSection(doc, "Difficult Moments", dto.difficultMoments(), headingFont, bodyFont);
            addSection(doc, "Gentle Reflection Questions", dto.reflectionQuestions(), headingFont, bodyFont);
            addSection(doc, "Supportive Suggestions", dto.supportiveSuggestions(), headingFont, bodyFont);

            doc.close();
            return out.toByteArray();
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to generate PDF report");
        }
    }

    private void addSection(Document doc, String heading, List<String> items, Font hFont, Font bFont) {
        if (items == null || items.isEmpty()) return;
        doc.add(new Paragraph(heading, hFont));
        for (String item : items) {
            doc.add(new Paragraph("• " + item, bFont));
        }
        doc.add(new Paragraph(" "));
    }

    public WeeklyReflectionDto toDto(WeeklyReflection wr) {
        return new WeeklyReflectionDto(
                wr.getId(),
                wr.getWeekStartDate(),
                wr.getWeekEndDate(),
                encryptionService.decrypt(wr.getEmotionalOverviewEncrypted()),
                parseList(wr.getCommonThemesJson()),
                parseList(wr.getPositivePatternsJson()),
                parseList(wr.getDifficultMomentsJson()),
                parseList(wr.getReflectionQuestionsJson()),
                parseList(wr.getSupportiveSuggestionsJson()),
                wr.getEntryCount(),
                wr.getModelUsed(),
                wr.getCreatedAt()
        );
    }

    private List<String> readStringArray(JsonNode node, String field) {
        List<String> out = new ArrayList<>();
        if (node.has(field) && node.get(field).isArray()) {
            for (JsonNode item : node.get(field)) {
                if (!item.asText().isBlank()) out.add(item.asText().trim());
            }
        }
        return out;
    }

    private List<String> parseList(String json) {
        try {
            return objectMapper.readValue(json, LIST_STRING);
        } catch (Exception e) {
            return List.of();
        }
    }
}
