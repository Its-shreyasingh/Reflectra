package com.reflectra.service;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Locale;
import java.util.regex.Pattern;

/**
 * Deterministic safety-first check that runs BEFORE ordinary AI mood analysis.
 * Does not treat ordinary sadness, stress, or frustration as a crisis.
 */
@Service
public class DistressSafeguardService {

    private static final List<Pattern> HIGH_RISK_PATTERNS = List.of(
            Pattern.compile("\\b(kill myself|end my life|want to die|suicidal|suicide|commit suicide)\\b", Pattern.CASE_INSENSITIVE),
            Pattern.compile("\\b(hurt myself|self[- ]?harm|cut myself|no reason to live|better off dead)\\b", Pattern.CASE_INSENSITIVE),
            Pattern.compile("\\b(jeene ka mann nahi|mar jana chahta|mar jana chahti|khud ko nuksan|apni jaan lena)\\b", Pattern.CASE_INSENSITIVE)
    );

    public boolean isDistressDetected(String text) {
        if (text == null || text.isBlank()) return false;
        String normalized = text.toLowerCase(Locale.ROOT);
        return HIGH_RISK_PATTERNS.stream().anyMatch(p -> p.matcher(normalized).find());
    }

    public String getSupportMessage() {
        return "It sounds like you may be going through a deeply painful moment, and you do not have to carry it alone. "
                + "Please consider reaching out to someone you trust or a qualified mental health professional. "
                + "In India, you can call Tele-MANAS at 14416 (24/7, free, and confidential). "
                + "If you are in immediate physical danger, please contact local emergency services (112) right away.";
    }
}
