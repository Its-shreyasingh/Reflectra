package com.reflectra.domain;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "journal_entries")
public class JournalEntry {
    @Id
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "title_encrypted", nullable = false, columnDefinition = "TEXT")
    private String titleEncrypted;

    @Column(name = "content_encrypted", nullable = false, columnDefinition = "TEXT")
    private String contentEncrypted;

    @Column(name = "mood_rating")
    private Integer moodRating;

    @Column(name = "sleep_tag", length = 64)
    private String sleepTag;

    @Column(name = "exercise_tag", length = 64)
    private String exerciseTag;

    @Column(name = "tags_json", nullable = false, columnDefinition = "TEXT")
    private String tagsJson = "[]";

    @Column(name = "is_draft", nullable = false)
    private boolean isDraft = false;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 16)
    private EntrySource source = EntrySource.TYPED;

    @Enumerated(EnumType.STRING)
    @Column(name = "analysis_status", nullable = false, length = 32)
    private AnalysisStatus analysisStatus = AnalysisStatus.PENDING;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    @PrePersist
    void prePersist() {
        if (id == null) id = UUID.randomUUID();
        Instant now = Instant.now();
        if (createdAt == null) createdAt = now;
        updatedAt = now;
    }

    @PreUpdate
    void preUpdate() {
        updatedAt = Instant.now();
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public String getTitleEncrypted() { return titleEncrypted; }
    public void setTitleEncrypted(String titleEncrypted) { this.titleEncrypted = titleEncrypted; }
    public String getContentEncrypted() { return contentEncrypted; }
    public void setContentEncrypted(String contentEncrypted) { this.contentEncrypted = contentEncrypted; }
    public Integer getMoodRating() { return moodRating; }
    public void setMoodRating(Integer moodRating) { this.moodRating = moodRating; }
    public String getSleepTag() { return sleepTag; }
    public void setSleepTag(String sleepTag) { this.sleepTag = sleepTag; }
    public String getExerciseTag() { return exerciseTag; }
    public void setExerciseTag(String exerciseTag) { this.exerciseTag = exerciseTag; }
    public String getTagsJson() { return tagsJson; }
    public void setTagsJson(String tagsJson) { this.tagsJson = tagsJson; }
    public boolean isDraft() { return isDraft; }
    public void setDraft(boolean draft) { isDraft = draft; }
    public EntrySource getSource() { return source; }
    public void setSource(EntrySource source) { this.source = source; }
    public AnalysisStatus getAnalysisStatus() { return analysisStatus; }
    public void setAnalysisStatus(AnalysisStatus analysisStatus) { this.analysisStatus = analysisStatus; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
}
