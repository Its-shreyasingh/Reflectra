package com.reflectra.domain;

import jakarta.persistence.*;
import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "weekly_reflections")
public class WeeklyReflection {
    @Id
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "week_start_date", nullable = false)
    private LocalDate weekStartDate;

    @Column(name = "week_end_date", nullable = false)
    private LocalDate weekEndDate;

    @Column(name = "emotional_overview_encrypted", nullable = false, columnDefinition = "TEXT")
    private String emotionalOverviewEncrypted;

    @Column(name = "common_themes_json", nullable = false, columnDefinition = "TEXT")
    private String commonThemesJson = "[]";

    @Column(name = "positive_patterns_json", nullable = false, columnDefinition = "TEXT")
    private String positivePatternsJson = "[]";

    @Column(name = "difficult_moments_json", nullable = false, columnDefinition = "TEXT")
    private String difficultMomentsJson = "[]";

    @Column(name = "reflection_questions_json", nullable = false, columnDefinition = "TEXT")
    private String reflectionQuestionsJson = "[]";

    @Column(name = "supportive_suggestions_json", nullable = false, columnDefinition = "TEXT")
    private String supportiveSuggestionsJson = "[]";

    @Column(name = "entry_count", nullable = false)
    private int entryCount;

    @Column(name = "model_used", length = 128)
    private String modelUsed;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    @PrePersist
    void prePersist() {
        if (id == null) id = UUID.randomUUID();
        if (createdAt == null) createdAt = Instant.now();
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public LocalDate getWeekStartDate() { return weekStartDate; }
    public void setWeekStartDate(LocalDate weekStartDate) { this.weekStartDate = weekStartDate; }
    public LocalDate getWeekEndDate() { return weekEndDate; }
    public void setWeekEndDate(LocalDate weekEndDate) { this.weekEndDate = weekEndDate; }
    public String getEmotionalOverviewEncrypted() { return emotionalOverviewEncrypted; }
    public void setEmotionalOverviewEncrypted(String emotionalOverviewEncrypted) { this.emotionalOverviewEncrypted = emotionalOverviewEncrypted; }
    public String getCommonThemesJson() { return commonThemesJson; }
    public void setCommonThemesJson(String commonThemesJson) { this.commonThemesJson = commonThemesJson; }
    public String getPositivePatternsJson() { return positivePatternsJson; }
    public void setPositivePatternsJson(String positivePatternsJson) { this.positivePatternsJson = positivePatternsJson; }
    public String getDifficultMomentsJson() { return difficultMomentsJson; }
    public void setDifficultMomentsJson(String difficultMomentsJson) { this.difficultMomentsJson = difficultMomentsJson; }
    public String getReflectionQuestionsJson() { return reflectionQuestionsJson; }
    public void setReflectionQuestionsJson(String reflectionQuestionsJson) { this.reflectionQuestionsJson = reflectionQuestionsJson; }
    public String getSupportiveSuggestionsJson() { return supportiveSuggestionsJson; }
    public void setSupportiveSuggestionsJson(String supportiveSuggestionsJson) { this.supportiveSuggestionsJson = supportiveSuggestionsJson; }
    public int getEntryCount() { return entryCount; }
    public void setEntryCount(int entryCount) { this.entryCount = entryCount; }
    public String getModelUsed() { return modelUsed; }
    public void setModelUsed(String modelUsed) { this.modelUsed = modelUsed; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}
