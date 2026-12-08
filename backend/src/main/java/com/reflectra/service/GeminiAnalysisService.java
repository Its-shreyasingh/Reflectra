package com.reflectra.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.reflectra.config.ReflectraProperties;
import com.reflectra.domain.*;
import com.reflectra.repository.*;
import com.reflectra.security.AesGcmEncryptionService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.transaction.support.TransactionTemplate;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class GeminiAnalysisService {
    private static final Logger log = LoggerFactory.getLogger(GeminiAnalysisService.class);

    private final JournalEntryRepository entryRepository;
    private final MoodAnalysisRepository analysisRepository;
    private final UserConsentRepository consentRepository;
    private final UserSettingsRepository settingsRepository;
    private final AesGcmEncryptionService encryptionService;
    private final DistressSafeguardService distressSafeguardService;
    private final ReflectraProperties properties;
    private final ObjectMapper objectMapper;
    private final ChatClient chatClient;
    private final TransactionTemplate transactionTemplate;
    private final ConcurrentHashMap<UUID, Object> entryLocks = new ConcurrentHashMap<>();

    public GeminiAnalysisService(
            JournalEntryRepository entryRepository,
            MoodAnalysisRepository analysisRepository,
            UserConsentRepository consentRepository,
            UserSettingsRepository settingsRepository,
            AesGcmEncryptionService encryptionService,
            DistressSafeguardService distressSafeguardService,
            ReflectraProperties properties,
            ObjectMapper objectMapper,
            TransactionTemplate transactionTemplate,
            ObjectProvider<ChatClient.Builder> chatClientBuilderProvider
    ) {
        this.entryRepository = entryRepository;
        this.analysisRepository = analysisRepository;
        this.consentRepository = consentRepository;
        this.settingsRepository = settingsRepository;
        this.encryptionService = encryptionService;
        this.distressSafeguardService = distressSafeguardService;
        this.properties = properties;
        this.objectMapper = objectMapper;
        this.transactionTemplate = transactionTemplate;
        ChatClient.Builder builder = chatClientBuilderProvider.getIfAvailable();
        this.chatClient = builder != null ? builder.build() : null;
    }

    @Async("reflectraAsyncExecutor")
    public void analyzeEntryAsync(UUID entryId, UUID userId) {
        analyzeEntrySync(entryId, userId);
    }

    public void analyzeEntrySync(UUID entryId, UUID userId) {
        Object lock = entryLocks.computeIfAbsent(entryId, k -> new Object());
        synchronized (lock) {
            try {
                transactionTemplate.executeWithoutResult(status -> doAnalyzeEntry(entryId, userId));
            } finally {
                entryLocks.remove(entryId, lock);
            }
        }
    }

    private void doAnalyzeEntry(UUID entryId, UUID userId) {
        JournalEntry entry = entryRepository.findByIdAndUserId(entryId, userId).orElse(null);
        if (entry == null || entry.isDraft()) return;

        UserSettings settings = settingsRepository.findByUserId(userId).orElse(null);
        UserConsent consent = consentRepository.findByUserId(userId).orElse(null);

        String plainContent = encryptionService.decrypt(entry.getContentEncrypted());

        // 1. Always run deterministic Distress Safeguard first (works even in Private Mode!)
        if (distressSafeguardService.isDistressDetected(plainContent)) {
            MoodAnalysis analysis = analysisRepository.findByEntryId(entryId).orElseGet(MoodAnalysis::new);
            analysis.setEntry(entry);
            analysis.setDistressFlagged(true);
            analysis.setDistressMessage(distressSafeguardService.getSupportMessage());
            analysis.setPrimaryEmotion("distressed");
            analysis.setThemesJson("[]");
            analysis.setAnalyzedAt(Instant.now());
            analysisRepository.save(analysis);

            entry.setAnalysisStatus(AnalysisStatus.DISTRESS_SAFEGUARD);
            entryRepository.save(entry);
            return;
        }

        // 2. Enforce Private Mode & explicit Cloud AI consent
        if ((settings != null && settings.isPrivateMode()) || consent == null || !consent.isCloudAiConsent()) {
            entry.setAnalysisStatus(AnalysisStatus.SKIPPED_PRIVATE_MODE);
            entryRepository.save(entry);
            return;
        }

        // 3. Check AI configuration
        if (!properties.getAi().isEnabled() || !properties.getAi().hasValidApiKey() || chatClient == null) {
            markFailed(entry, "Gemini API key is not configured on the backend.");
            return;
        }

        entry.setAnalysisStatus(AnalysisStatus.PROCESSING);
        entryRepository.save(entry);

        try {
            String prompt = """
                    You are a gentle, privacy-respecting emotional reflection assistant.
                    Analyze the following personal journal entry (it may be in English, Hindi, or Hinglish).
                    Return ONLY valid JSON with these exact keys:
                    {
                      "primaryEmotion": "one lowercase emotion word e.g. calm, anxious, grateful, proud, sad, overwhelmed",
                      "intensity": integer from 1 to 5,
                      "themes": ["1 to 3 short lowercase theme strings"],
                      "summary": "1-2 sentence neutral, empathetic summary",
                      "reflectionQuestion": "1 gentle open-ended reflection question",
                      "suggestion": "1 practical, non-clinical supportive suggestion"
                    }
                    Do not diagnose medical or mental health conditions. Do not include markdown fences.
                    Journal entry:
                    """ + plainContent;

            String rawResponse = chatClient.prompt()
                    .user(prompt)
                    .call()
                    .content();

            String cleanedJson = stripMarkdownFences(rawResponse);
            JsonNode node = objectMapper.readTree(cleanedJson);

            String primaryEmotion = node.path("primaryEmotion").asText("").trim().toLowerCase();
            int intensity = node.path("intensity").asInt(0);
            if (primaryEmotion.isEmpty() || intensity < 1 || intensity > 5) {
                throw new IllegalArgumentException("Invalid structured JSON response from Gemini.");
            }

            List<String> themes = new ArrayList<>();
            if (node.has("themes") && node.get("themes").isArray()) {
                for (JsonNode t : node.get("themes")) {
                    if (themes.size() < 3 && !t.asText().isBlank()) {
                        themes.add(t.asText().trim().toLowerCase());
                    }
                }
            }

            MoodAnalysis analysis = analysisRepository.findByEntryId(entryId).orElseGet(MoodAnalysis::new);
            analysis.setEntry(entry);
            analysis.setPrimaryEmotion(primaryEmotion);
            analysis.setIntensity(intensity);
            analysis.setThemesJson(objectMapper.writeValueAsString(themes));
            analysis.setSummaryEncrypted(encryptionService.encrypt(node.path("summary").asText("")));
            analysis.setReflectionQuestionEncrypted(encryptionService.encrypt(node.path("reflectionQuestion").asText("")));
            analysis.setSuggestionEncrypted(encryptionService.encrypt(node.path("suggestion").asText("")));
            analysis.setDistressFlagged(false);
            analysis.setDistressMessage(null);
            analysis.setErrorMessage(null);
            analysis.setModelUsed(properties.getAi().getTextModel());
            analysis.setAnalyzedAt(Instant.now());
            analysisRepository.save(analysis);

            entry.setAnalysisStatus(AnalysisStatus.COMPLETED);
            entryRepository.save(entry);
        } catch (Exception ex) {
            log.warn("Gemini analysis failed for entry {}", entryId);
            markFailed(entry, "Gemini analysis unavailable: " + safeMessage(ex));
        }
    }

    private void markFailed(JournalEntry entry, String message) {
        MoodAnalysis analysis = analysisRepository.findByEntryId(entry.getId()).orElseGet(MoodAnalysis::new);
        analysis.setEntry(entry);
        analysis.setErrorMessage(message);
        analysis.setAnalyzedAt(Instant.now());
        analysisRepository.save(analysis);

        entry.setAnalysisStatus(AnalysisStatus.FAILED);
        entryRepository.save(entry);
    }

    private String stripMarkdownFences(String raw) {
        if (raw == null) return "{}";
        String trimmed = raw.trim();
        if (trimmed.startsWith("```")) {
            trimmed = trimmed.replaceFirst("^```[a-zA-Z]*\\s*", "");
            trimmed = trimmed.replaceFirst("\\s*```$", "");
        }
        return trimmed.trim();
    }

    private String safeMessage(Exception ex) {
        String msg = ex.getMessage();
        if (msg == null || msg.isBlank()) return "Temporary service error.";
        return msg.length() > 180 ? msg.substring(0, 180) : msg;
    }
}
