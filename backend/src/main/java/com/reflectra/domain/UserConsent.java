package com.reflectra.domain;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "user_consents")
public class UserConsent {
    @Id
    private UUID id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    @Column(name = "cloud_ai_consent", nullable = false)
    private boolean cloudAiConsent = false;

    @Column(name = "voice_transcription_consent", nullable = false)
    private boolean voiceTranscriptionConsent = false;

    @Column(name = "privacy_policy_accepted", nullable = false)
    private boolean privacyPolicyAccepted = false;

    @Column(name = "consent_updated_at", nullable = false)
    private Instant consentUpdatedAt;

    @PrePersist
    void prePersist() {
        if (id == null) id = UUID.randomUUID();
        if (consentUpdatedAt == null) consentUpdatedAt = Instant.now();
    }

    @PreUpdate
    void preUpdate() {
        consentUpdatedAt = Instant.now();
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public boolean isCloudAiConsent() { return cloudAiConsent; }
    public void setCloudAiConsent(boolean cloudAiConsent) { this.cloudAiConsent = cloudAiConsent; }
    public boolean isVoiceTranscriptionConsent() { return voiceTranscriptionConsent; }
    public void setVoiceTranscriptionConsent(boolean voiceTranscriptionConsent) { this.voiceTranscriptionConsent = voiceTranscriptionConsent; }
    public boolean isPrivacyPolicyAccepted() { return privacyPolicyAccepted; }
    public void setPrivacyPolicyAccepted(boolean privacyPolicyAccepted) { this.privacyPolicyAccepted = privacyPolicyAccepted; }
    public Instant getConsentUpdatedAt() { return consentUpdatedAt; }
    public void setConsentUpdatedAt(Instant consentUpdatedAt) { this.consentUpdatedAt = consentUpdatedAt; }
}
