package com.reflectra.domain;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "mood_analyses")
public class MoodAnalysis {
    @Id
    private UUID id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "entry_id", nullable = false, unique = true)
    private JournalEntry entry;

    @Column(name = "primary_emotion", length = 64)
    private String primaryEmotion;

    private Integer intensity;

    @Column(name = "themes_json", nullable = false, columnDefinition = "TEXT")
    private String themesJson = "[]";

    @Column(name = "summary_encrypted", columnDefinition = "TEXT")
    private String summaryEncrypted;

    @Column(name = "reflection_question_encrypted", columnDefinition = "TEXT")
    private String reflectionQuestionEncrypted;

    @Column(name = "suggestion_encrypted", columnDefinition = "TEXT")
    private String suggestionEncrypted;

    @Column(name = "distress_flagged", nullable = false)
    private boolean distressFlagged = false;

    @Column(name = "distress_message", columnDefinition = "TEXT")
    private String distressMessage;

    @Column(name = "model_used", length = 128)
    private String modelUsed;

    @Column(name = "error_message", columnDefinition = "TEXT")
    private String errorMessage;

    @Column(name = "analyzed_at", nullable = false)
    private Instant analyzedAt;

    @PrePersist
    void prePersist() {
        if (id == null) id = UUID.randomUUID();
        if (analyzedAt == null) analyzedAt = Instant.now();
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }
    public JournalEntry getEntry() { return entry; }
    public void setEntry(JournalEntry entry) { this.entry = entry; }
    public String getPrimaryEmotion() { return primaryEmotion; }
    public void setPrimaryEmotion(String primaryEmotion) { this.primaryEmotion = primaryEmotion; }
    public Integer getIntensity() { return intensity; }
    public void setIntensity(Integer intensity) { this.intensity = intensity; }
    public String getThemesJson() { return themesJson; }
    public void setThemesJson(String themesJson) { this.themesJson = themesJson; }
    public String getSummaryEncrypted() { return summaryEncrypted; }
    public void setSummaryEncrypted(String summaryEncrypted) { this.summaryEncrypted = summaryEncrypted; }
    public String getReflectionQuestionEncrypted() { return reflectionQuestionEncrypted; }
    public void setReflectionQuestionEncrypted(String reflectionQuestionEncrypted) { this.reflectionQuestionEncrypted = reflectionQuestionEncrypted; }
    public String getSuggestionEncrypted() { return suggestionEncrypted; }
    public void setSuggestionEncrypted(String suggestionEncrypted) { this.suggestionEncrypted = suggestionEncrypted; }
    public boolean isDistressFlagged() { return distressFlagged; }
    public void setDistressFlagged(boolean distressFlagged) { this.distressFlagged = distressFlagged; }
    public String getDistressMessage() { return distressMessage; }
    public void setDistressMessage(String distressMessage) { this.distressMessage = distressMessage; }
    public String getModelUsed() { return modelUsed; }
    public void setModelUsed(String modelUsed) { this.modelUsed = modelUsed; }
    public String getErrorMessage() { return errorMessage; }
    public void setErrorMessage(String errorMessage) { this.errorMessage = errorMessage; }
    public Instant getAnalyzedAt() { return analyzedAt; }
    public void setAnalyzedAt(Instant analyzedAt) { this.analyzedAt = analyzedAt; }
}
