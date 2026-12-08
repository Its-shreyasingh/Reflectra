package com.reflectra.dto;

import com.reflectra.domain.AnalysisStatus;
import com.reflectra.domain.EntrySource;
import jakarta.validation.constraints.*;
import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

public final class Dtos {
    private Dtos() {}

    public record RegisterRequest(
            @NotBlank @Size(min = 2, max = 150) String fullName,
            @NotBlank @Email String email,
            @NotBlank @Size(min = 8, max = 128) String password,
            String preferredLanguage
    ) {}

    public record LoginRequest(
            @NotBlank @Email String email,
            @NotBlank String password
    ) {}

    public record UserProfileDto(
            UUID id,
            String email,
            String fullName,
            String preferredLanguage,
            String timezone,
            String bio,
            Instant createdAt
    ) {}

    public record UserConsentsDto(
            boolean cloudAiConsent,
            boolean voiceTranscriptionConsent,
            boolean privacyPolicyAccepted,
            Instant consentUpdatedAt
    ) {}

    public record UserSettingsDto(
            String theme,
            boolean privateMode,
            boolean weeklyReflectionNotifications,
            String reminderTime
    ) {}

    public record AuthUserResponse(
            UserProfileDto profile,
            UserConsentsDto consents,
            UserSettingsDto settings
    ) {}

    public record AuthResponse(
            String token,
            long expiresInMs,
            AuthUserResponse user
    ) {}

    public record UpdateProfileRequest(
            @Size(min = 2, max = 150) String fullName,
            String preferredLanguage,
            String timezone,
            @Size(max = 1000) String bio
    ) {}

    public record UpdateConsentsRequest(
            Boolean cloudAiConsent,
            Boolean voiceTranscriptionConsent,
            Boolean privacyPolicyAccepted
    ) {}

    public record UpdateSettingsRequest(
            String theme,
            Boolean privateMode,
            Boolean weeklyReflectionNotifications,
            String reminderTime
    ) {}

    public record ChangePasswordRequest(
            @NotBlank String currentPassword,
            @NotBlank @Size(min = 8, max = 128) String newPassword
    ) {}

    public record DeleteAccountRequest(
            @NotBlank String password,
            @NotBlank String confirmation
    ) {}

    public record JournalEntryRequest(
            @NotBlank @Size(max = 250) String title,
            @NotBlank String content,
            @Min(1) @Max(5) Integer moodRating,
            @Size(max = 64) String sleepTag,
            @Size(max = 64) String exerciseTag,
            List<String> tags,
            Boolean isDraft,
            EntrySource source
    ) {}

    public record MoodAnalysisDto(
            UUID id,
            String primaryEmotion,
            Integer intensity,
            List<String> themes,
            String summary,
            String reflectionQuestion,
            String suggestion,
            boolean distressFlagged,
            String distressMessage,
            String modelUsed,
            String errorMessage,
            Instant analyzedAt
    ) {}

    public record JournalEntryDto(
            UUID id,
            String title,
            String content,
            Integer moodRating,
            String sleepTag,
            String exerciseTag,
            List<String> tags,
            boolean isDraft,
            EntrySource source,
            AnalysisStatus analysisStatus,
            MoodAnalysisDto analysis,
            Instant createdAt,
            Instant updatedAt
    ) {}

    public record PageResponse<T>(
            List<T> content,
            long totalElements,
            int totalPages,
            int number,
            int size
    ) {}

    public record EmotionCountDto(String emotion, long count) {}
    public record ThemeCountDto(String theme, long count) {}
    public record MoodTrendPointDto(String date, Double averageMood, long entryCount, String dominantEmotion) {}

    public record WeeklyReflectionDto(
            UUID id,
            LocalDate weekStartDate,
            LocalDate weekEndDate,
            String emotionalOverview,
            List<String> commonThemes,
            List<String> positivePatterns,
            List<String> difficultMoments,
            List<String> reflectionQuestions,
            List<String> supportiveSuggestions,
            int entryCount,
            String modelUsed,
            Instant createdAt
    ) {}

    public record DashboardSummaryDto(
            Double averageMood,
            long totalEntries,
            long weeklyEntryCount,
            String topRecurringTheme,
            List<EmotionCountDto> emotionBreakdown,
            List<ThemeCountDto> topThemes,
            List<JournalEntryDto> recentEntries,
            WeeklyReflectionDto latestWeeklyReflection,
            boolean aiConfigured
    ) {}

    public record ApiError(int status, String error, String message, Instant timestamp) {}
}
