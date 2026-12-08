package com.reflectra.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.reflectra.domain.*;
import com.reflectra.dto.Dtos.*;
import com.reflectra.repository.*;
import com.reflectra.security.AesGcmEncryptionService;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.*;

@Service
public class JournalService {
    private static final TypeReference<List<String>> LIST_STRING = new TypeReference<>() {};

    private final JournalEntryRepository entryRepository;
    private final MoodAnalysisRepository analysisRepository;
    private final UserRepository userRepository;
    private final AesGcmEncryptionService encryptionService;
    private final GeminiAnalysisService geminiAnalysisService;
    private final ObjectMapper objectMapper;

    public JournalService(
            JournalEntryRepository entryRepository,
            MoodAnalysisRepository analysisRepository,
            UserRepository userRepository,
            AesGcmEncryptionService encryptionService,
            GeminiAnalysisService geminiAnalysisService,
            ObjectMapper objectMapper
    ) {
        this.entryRepository = entryRepository;
        this.analysisRepository = analysisRepository;
        this.userRepository = userRepository;
        this.encryptionService = encryptionService;
        this.geminiAnalysisService = geminiAnalysisService;
        this.objectMapper = objectMapper;
    }

    @Transactional
    public JournalEntryDto create(UUID userId, JournalEntryRequest req) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        JournalEntry entry = new JournalEntry();
        entry.setUser(user);
        applyRequest(entry, req);
        entry.setSource(req.source() != null ? req.source() : EntrySource.TYPED);
        entry.setAnalysisStatus(entry.isDraft() ? AnalysisStatus.PENDING : AnalysisStatus.PENDING);
        entry = entryRepository.save(entry);

        if (!entry.isDraft()) {
            UUID entryId = entry.getId();
            if (TransactionSynchronizationManager.isSynchronizationActive()) {
                TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
                    @Override
                    public void afterCommit() {
                        geminiAnalysisService.analyzeEntryAsync(entryId, userId);
                    }
                });
            } else {
                geminiAnalysisService.analyzeEntryAsync(entryId, userId);
            }
        }
        return toDto(entry, null);
    }

    @Transactional
    public JournalEntryDto update(UUID userId, UUID entryId, JournalEntryRequest req) {
        JournalEntry entry = entryRepository.findByIdAndUserId(entryId, userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Journal entry not found"));

        applyRequest(entry, req);
        entry = entryRepository.save(entry);

        if (!entry.isDraft()) {
            geminiAnalysisService.analyzeEntryAsync(entry.getId(), userId);
        }
        MoodAnalysis analysis = analysisRepository.findByEntryId(entryId).orElse(null);
        return toDto(entry, analysis);
    }

    @Transactional(readOnly = true)
    public JournalEntryDto getById(UUID userId, UUID entryId) {
        JournalEntry entry = entryRepository.findByIdAndUserId(entryId, userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Journal entry not found"));
        MoodAnalysis analysis = analysisRepository.findByEntryId(entryId).orElse(null);
        return toDto(entry, analysis);
    }

    @Transactional
    public void delete(UUID userId, UUID entryId) {
        JournalEntry entry = entryRepository.findByIdAndUserId(entryId, userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Journal entry not found"));
        entryRepository.delete(entry);
    }

    @Transactional
    public JournalEntryDto triggerAnalysis(UUID userId, UUID entryId) {
        JournalEntry entry = entryRepository.findByIdAndUserId(entryId, userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Journal entry not found"));
        if (entry.isDraft()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Publish draft before running AI analysis.");
        }
        geminiAnalysisService.analyzeEntrySync(entryId, userId);
        JournalEntry refreshed = entryRepository.findByIdAndUserId(entryId, userId).orElseThrow();
        MoodAnalysis analysis = analysisRepository.findByEntryId(entryId).orElse(null);
        return toDto(refreshed, analysis);
    }

    @Transactional(readOnly = true)
    public MoodAnalysisDto getAnalysis(UUID userId, UUID entryId) {
        entryRepository.findByIdAndUserId(entryId, userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Journal entry not found"));
        MoodAnalysis analysis = analysisRepository.findByEntryId(entryId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Analysis not available yet"));
        return toAnalysisDto(analysis);
    }

    @Transactional(readOnly = true)
    public PageResponse<JournalEntryDto> list(
            UUID userId,
            String search,
            String emotion,
            String tag,
            LocalDate fromDate,
            LocalDate toDate,
            String sort,
            int page,
            int size
    ) {
        List<JournalEntry> all = entryRepository.findByUserIdOrderByCreatedAtDesc(userId);
        Map<UUID, MoodAnalysis> analysisMap = new HashMap<>();
        for (MoodAnalysis a : analysisRepository.findByEntryUserId(userId)) {
            analysisMap.put(a.getEntry().getId(), a);
        }

        ZoneId zone = ZoneId.of("Asia/Kolkata");
        List<JournalEntryDto> filtered = new ArrayList<>();
        for (JournalEntry e : all) {
            MoodAnalysis analysis = analysisMap.get(e.getId());
            JournalEntryDto dto = toDto(e, analysis);

            if (search != null && !search.isBlank()) {
                String q = search.toLowerCase(Locale.ROOT);
                if (!dto.title().toLowerCase(Locale.ROOT).contains(q)
                        && !dto.content().toLowerCase(Locale.ROOT).contains(q)) {
                    continue;
                }
            }
            if (emotion != null && !emotion.isBlank()) {
                String em = dto.analysis() != null ? dto.analysis().primaryEmotion() : null;
                if (em == null || !em.toLowerCase(Locale.ROOT).contains(emotion.toLowerCase(Locale.ROOT))) {
                    continue;
                }
            }
            if (tag != null && !tag.isBlank()) {
                String tq = tag.toLowerCase(Locale.ROOT);
                if (dto.tags().stream().noneMatch(t -> t.toLowerCase(Locale.ROOT).contains(tq))) {
                    continue;
                }
            }
            LocalDate entryDate = dto.createdAt().atZone(zone).toLocalDate();
            if (fromDate != null && entryDate.isBefore(fromDate)) continue;
            if (toDate != null && entryDate.isAfter(toDate)) continue;

            filtered.add(dto);
        }

        if ("oldest".equalsIgnoreCase(sort)) {
            Collections.reverse(filtered);
        }

        int safeSize = Math.max(1, Math.min(size, 100));
        int safePage = Math.max(0, page);
        int fromIdx = Math.min(safePage * safeSize, filtered.size());
        int toIdx = Math.min(fromIdx + safeSize, filtered.size());
        int totalPages = (int) Math.ceil((double) filtered.size() / safeSize);

        return new PageResponse<>(filtered.subList(fromIdx, toIdx), filtered.size(), totalPages, safePage, safeSize);
    }

    public JournalEntryDto toDto(JournalEntry entry, MoodAnalysis analysis) {
        return new JournalEntryDto(
                entry.getId(),
                encryptionService.decrypt(entry.getTitleEncrypted()),
                encryptionService.decrypt(entry.getContentEncrypted()),
                entry.getMoodRating(),
                entry.getSleepTag(),
                entry.getExerciseTag(),
                parseList(entry.getTagsJson()),
                entry.isDraft(),
                entry.getSource(),
                entry.getAnalysisStatus(),
                analysis != null ? toAnalysisDto(analysis) : null,
                entry.getCreatedAt(),
                entry.getUpdatedAt()
        );
    }

    public MoodAnalysisDto toAnalysisDto(MoodAnalysis a) {
        return new MoodAnalysisDto(
                a.getId(),
                a.getPrimaryEmotion(),
                a.getIntensity(),
                parseList(a.getThemesJson()),
                a.getSummaryEncrypted() != null ? encryptionService.decrypt(a.getSummaryEncrypted()) : null,
                a.getReflectionQuestionEncrypted() != null ? encryptionService.decrypt(a.getReflectionQuestionEncrypted()) : null,
                a.getSuggestionEncrypted() != null ? encryptionService.decrypt(a.getSuggestionEncrypted()) : null,
                a.isDistressFlagged(),
                a.getDistressMessage(),
                a.getModelUsed(),
                a.getErrorMessage(),
                a.getAnalyzedAt()
        );
    }

    private void applyRequest(JournalEntry entry, JournalEntryRequest req) {
        entry.setTitleEncrypted(encryptionService.encrypt(req.title().trim()));
        entry.setContentEncrypted(encryptionService.encrypt(req.content().trim()));
        entry.setMoodRating(req.moodRating());
        entry.setSleepTag(req.sleepTag());
        entry.setExerciseTag(req.exerciseTag());
        entry.setDraft(Boolean.TRUE.equals(req.isDraft()));
        try {
            List<String> cleanTags = req.tags() == null ? List.of() : req.tags().stream()
                    .map(String::trim)
                    .filter(s -> !s.isEmpty())
                    .distinct()
                    .toList();
            entry.setTagsJson(objectMapper.writeValueAsString(cleanTags));
        } catch (Exception e) {
            entry.setTagsJson("[]");
        }
    }

    private List<String> parseList(String json) {
        if (json == null || json.isBlank()) return List.of();
        try {
            return objectMapper.readValue(json, LIST_STRING);
        } catch (Exception e) {
            return List.of();
        }
    }
}
