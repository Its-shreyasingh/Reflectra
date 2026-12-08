package com.reflectra.service;

import com.reflectra.domain.*;
import com.reflectra.dto.Dtos.*;
import com.reflectra.repository.*;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.UUID;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final UserProfileRepository profileRepository;
    private final UserConsentRepository consentRepository;
    private final UserSettingsRepository settingsRepository;
    private final JournalEntryRepository entryRepository;
    private final MoodAnalysisRepository analysisRepository;
    private final WeeklyReflectionRepository reflectionRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(
            UserRepository userRepository,
            UserProfileRepository profileRepository,
            UserConsentRepository consentRepository,
            UserSettingsRepository settingsRepository,
            JournalEntryRepository entryRepository,
            MoodAnalysisRepository analysisRepository,
            WeeklyReflectionRepository reflectionRepository,
            PasswordEncoder passwordEncoder
    ) {
        this.userRepository = userRepository;
        this.profileRepository = profileRepository;
        this.consentRepository = consentRepository;
        this.settingsRepository = settingsRepository;
        this.entryRepository = entryRepository;
        this.analysisRepository = analysisRepository;
        this.reflectionRepository = reflectionRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public AuthUserResponse getMe(UUID userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        UserProfile profile = profileRepository.findByUserId(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Profile not found"));
        UserConsent consent = consentRepository.findByUserId(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Consent not found"));
        UserSettings settings = settingsRepository.findByUserId(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Settings not found"));

        return new AuthUserResponse(
                new UserProfileDto(
                        user.getId(),
                        user.getEmail(),
                        profile.getFullName(),
                        profile.getPreferredLanguage(),
                        profile.getTimezone(),
                        profile.getBio(),
                        user.getCreatedAt()
                ),
                new UserConsentsDto(
                        consent.isCloudAiConsent(),
                        consent.isVoiceTranscriptionConsent(),
                        consent.isPrivacyPolicyAccepted(),
                        consent.getConsentUpdatedAt()
                ),
                new UserSettingsDto(
                        settings.getTheme(),
                        settings.isPrivateMode(),
                        settings.isWeeklyReflectionNotifications(),
                        settings.getReminderTime()
                )
        );
    }

    @Transactional
    public AuthUserResponse updateProfile(UUID userId, UpdateProfileRequest req) {
        UserProfile profile = profileRepository.findByUserId(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Profile not found"));
        if (req.fullName() != null && !req.fullName().isBlank()) {
            profile.setFullName(req.fullName().trim());
        }
        if (req.preferredLanguage() != null && !req.preferredLanguage().isBlank()) {
            profile.setPreferredLanguage(req.preferredLanguage().trim());
        }
        if (req.timezone() != null && !req.timezone().isBlank()) {
            profile.setTimezone(req.timezone().trim());
        }
        if (req.bio() != null) {
            profile.setBio(req.bio().trim());
        }
        profileRepository.save(profile);
        return getMe(userId);
    }

    @Transactional
    public UserConsentsDto updateConsents(UUID userId, UpdateConsentsRequest req) {
        UserConsent consent = consentRepository.findByUserId(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Consent not found"));
        if (req.cloudAiConsent() != null) consent.setCloudAiConsent(req.cloudAiConsent());
        if (req.voiceTranscriptionConsent() != null) consent.setVoiceTranscriptionConsent(req.voiceTranscriptionConsent());
        if (req.privacyPolicyAccepted() != null) consent.setPrivacyPolicyAccepted(req.privacyPolicyAccepted());
        consent = consentRepository.save(consent);
        return new UserConsentsDto(
                consent.isCloudAiConsent(),
                consent.isVoiceTranscriptionConsent(),
                consent.isPrivacyPolicyAccepted(),
                consent.getConsentUpdatedAt()
        );
    }

    @Transactional
    public UserSettingsDto updateSettings(UUID userId, UpdateSettingsRequest req) {
        UserSettings settings = settingsRepository.findByUserId(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Settings not found"));
        if (req.theme() != null && ("dark".equals(req.theme()) || "light".equals(req.theme()))) {
            settings.setTheme(req.theme());
        }
        if (req.privateMode() != null) {
            settings.setPrivateMode(req.privateMode());
        }
        if (req.weeklyReflectionNotifications() != null) {
            settings.setWeeklyReflectionNotifications(req.weeklyReflectionNotifications());
        }
        if (req.reminderTime() != null) {
            settings.setReminderTime(req.reminderTime());
        }
        settings = settingsRepository.save(settings);
        return new UserSettingsDto(
                settings.getTheme(),
                settings.isPrivateMode(),
                settings.isWeeklyReflectionNotifications(),
                settings.getReminderTime()
        );
    }

    @Transactional
    public void changePassword(UUID userId, ChangePasswordRequest req) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        if (!passwordEncoder.matches(req.currentPassword(), user.getPasswordHash())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Current password is incorrect.");
        }
        user.setPasswordHash(passwordEncoder.encode(req.newPassword()));
        userRepository.save(user);
    }

    @Transactional
    public void deleteAccount(UUID userId, DeleteAccountRequest req) {
        if (!"DELETE".equals(req.confirmation())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Please type DELETE to confirm.");
        }
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        if (!passwordEncoder.matches(req.password(), user.getPasswordHash())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Password is incorrect.");
        }
        analysisRepository.deleteAll(analysisRepository.findByEntryUserId(userId));
        entryRepository.deleteAll(entryRepository.findByUserIdOrderByCreatedAtDesc(userId));
        reflectionRepository.deleteAll(reflectionRepository.findByUserIdOrderByWeekStartDateDesc(userId));
        profileRepository.findByUserId(userId).ifPresent(profileRepository::delete);
        consentRepository.findByUserId(userId).ifPresent(consentRepository::delete);
        settingsRepository.findByUserId(userId).ifPresent(settingsRepository::delete);
        userRepository.delete(user);
    }
}
