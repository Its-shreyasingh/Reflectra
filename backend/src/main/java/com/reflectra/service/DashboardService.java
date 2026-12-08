package com.reflectra.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.reflectra.config.ReflectraProperties;
import com.reflectra.domain.JournalEntry;
import com.reflectra.domain.MoodAnalysis;
import com.reflectra.domain.WeeklyReflection;
import com.reflectra.dto.Dtos.*;
import com.reflectra.repository.JournalEntryRepository;
import com.reflectra.repository.MoodAnalysisRepository;
import com.reflectra.repository.WeeklyReflectionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.temporal.ChronoUnit;
import java.util.*;

@Service
public class DashboardService {
    private static final TypeReference<List<String>> LIST_STRING = new TypeReference<>() {};

    private final JournalEntryRepository entryRepository;
    private final MoodAnalysisRepository analysisRepository;
    private final WeeklyReflectionRepository reflectionRepository;
    private final JournalService journalService;
    private final WeeklyReflectionService weeklyReflectionService;
    private final ReflectraProperties properties;
    private final ObjectMapper objectMapper;

    public DashboardService(
            JournalEntryRepository entryRepository,
            MoodAnalysisRepository analysisRepository,
            WeeklyReflectionRepository reflectionRepository,
            JournalService journalService,
            WeeklyReflectionService weeklyReflectionService,
            ReflectraProperties properties,
            ObjectMapper objectMapper
    ) {
        this.entryRepository = entryRepository;
        this.analysisRepository = analysisRepository;
        this.reflectionRepository = reflectionRepository;
        this.journalService = journalService;
        this.weeklyReflectionService = weeklyReflectionService;
        this.properties = properties;
        this.objectMapper = objectMapper;
    }

    @Transactional(readOnly = true)
    public DashboardSummaryDto getSummary(UUID userId) {
        List<JournalEntry> entries = entryRepository.findByUserIdOrderByCreatedAtDesc(userId);
        List<MoodAnalysis> analyses = analysisRepository.findByEntryUserId(userId);

        Map<UUID, MoodAnalysis> analysisByEntry = new HashMap<>();
        Map<String, Long> emotionCounts = new HashMap<>();
        Map<String, Long> themeCounts = new HashMap<>();

        for (MoodAnalysis a : analyses) {
            analysisByEntry.put(a.getEntry().getId(), a);
            if (a.getPrimaryEmotion() != null && !a.getPrimaryEmotion().isBlank() && !a.isDistressFlagged()) {
                emotionCounts.merge(a.getPrimaryEmotion().toLowerCase(Locale.ROOT), 1L, Long::sum);
            }
            for (String theme : parseThemes(a.getThemesJson())) {
                themeCounts.merge(theme.toLowerCase(Locale.ROOT), 1L, Long::sum);
            }
        }

        double moodSum = 0;
        int moodCount = 0;
        Instant weekAgo = Instant.now().minus(7, ChronoUnit.DAYS);
        long weeklyCount = 0;
        for (JournalEntry e : entries) {
            if (e.getMoodRating() != null) {
                moodSum += e.getMoodRating();
                moodCount++;
            }
            if (e.getCreatedAt().isAfter(weekAgo)) {
                weeklyCount++;
            }
        }

        Double averageMood = moodCount > 0 ? Math.round((moodSum / moodCount) * 10.0) / 10.0 : null;

        List<EmotionCountDto> emotionBreakdown = emotionCounts.entrySet().stream()
                .sorted(Map.Entry.<String, Long>comparingByValue().reversed())
                .map(e -> new EmotionCountDto(e.getKey(), e.getValue()))
                .toList();

        List<ThemeCountDto> topThemes = themeCounts.entrySet().stream()
                .sorted(Map.Entry.<String, Long>comparingByValue().reversed())
                .limit(8)
                .map(e -> new ThemeCountDto(e.getKey(), e.getValue()))
                .toList();

        String topRecurringTheme = topThemes.isEmpty() ? null : topThemes.get(0).theme();

        List<JournalEntryDto> recent = entries.stream()
                .limit(4)
                .map(e -> journalService.toDto(e, analysisByEntry.get(e.getId())))
                .toList();

        List<WeeklyReflection> reflections = reflectionRepository.findByUserIdOrderByWeekStartDateDesc(userId);
        WeeklyReflectionDto latestReflection = reflections.isEmpty()
                ? null
                : weeklyReflectionService.toDto(reflections.get(0));

        return new DashboardSummaryDto(
                averageMood,
                entries.size(),
                weeklyCount,
                topRecurringTheme,
                emotionBreakdown,
                topThemes,
                recent,
                latestReflection,
                properties.getAi().hasValidApiKey()
        );
    }

    @Transactional(readOnly = true)
    public List<MoodTrendPointDto> getMoodTrends(UUID userId, int days) {
        int safeDays = days == 30 ? 30 : 7;
        ZoneId zone = ZoneId.of("Asia/Kolkata");
        LocalDate today = LocalDate.now(zone);
        LocalDate start = today.minusDays(safeDays - 1L);

        List<JournalEntry> entries = entryRepository.findByUserIdAndCreatedAtAfterOrderByCreatedAtDesc(
                userId,
                start.atStartOfDay(zone).toInstant()
        );

        Map<LocalDate, List<Integer>> moodsByDay = new HashMap<>();
        Map<LocalDate, Integer> countsByDay = new HashMap<>();
        for (JournalEntry e : entries) {
            LocalDate d = e.getCreatedAt().atZone(zone).toLocalDate();
            countsByDay.merge(d, 1, Integer::sum);
            if (e.getMoodRating() != null) {
                moodsByDay.computeIfAbsent(d, k -> new ArrayList<>()).add(e.getMoodRating());
            }
        }

        List<MoodTrendPointDto> result = new ArrayList<>();
        for (int i = 0; i < safeDays; i++) {
            LocalDate d = start.plusDays(i);
            List<Integer> ratings = moodsByDay.getOrDefault(d, List.of());
            Double avg = ratings.isEmpty()
                    ? null
                    : Math.round(ratings.stream().mapToInt(Integer::intValue).average().orElse(0) * 10.0) / 10.0;
            result.add(new MoodTrendPointDto(d.toString(), avg, countsByDay.getOrDefault(d, 0), null));
        }
        return result;
    }

    @Transactional(readOnly = true)
    public List<ThemeCountDto> getThemes(UUID userId) {
        return getSummary(userId).topThemes();
    }

    private List<String> parseThemes(String json) {
        if (json == null || json.isBlank()) return List.of();
        try {
            return objectMapper.readValue(json, LIST_STRING);
        } catch (Exception e) {
            return List.of();
        }
    }
}
