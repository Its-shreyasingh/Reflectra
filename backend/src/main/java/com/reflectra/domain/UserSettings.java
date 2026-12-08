package com.reflectra.domain;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "user_settings")
public class UserSettings {
    @Id
    private UUID id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    @Column(nullable = false, length = 16)
    private String theme = "light";

    @Column(name = "private_mode", nullable = false)
    private boolean privateMode = false;

    @Column(name = "weekly_reflection_notifications", nullable = false)
    private boolean weeklyReflectionNotifications = true;

    @Column(name = "reminder_time", length = 16)
    private String reminderTime;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    @PrePersist
    void prePersist() {
        if (id == null) id = UUID.randomUUID();
        if (updatedAt == null) updatedAt = Instant.now();
    }

    @PreUpdate
    void preUpdate() {
        updatedAt = Instant.now();
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public String getTheme() { return theme; }
    public void setTheme(String theme) { this.theme = theme; }
    public boolean isPrivateMode() { return privateMode; }
    public void setPrivateMode(boolean privateMode) { this.privateMode = privateMode; }
    public boolean isWeeklyReflectionNotifications() { return weeklyReflectionNotifications; }
    public void setWeeklyReflectionNotifications(boolean weeklyReflectionNotifications) { this.weeklyReflectionNotifications = weeklyReflectionNotifications; }
    public String getReminderTime() { return reminderTime; }
    public void setReminderTime(String reminderTime) { this.reminderTime = reminderTime; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
}
