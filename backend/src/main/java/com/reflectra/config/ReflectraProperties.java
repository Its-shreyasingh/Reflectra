package com.reflectra.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "reflectra")
public class ReflectraProperties {
    private Ai ai = new Ai();
    private Security security = new Security();

    public Ai getAi() {
        return ai;
    }

    public void setAi(Ai ai) {
        this.ai = ai;
    }

    public Security getSecurity() {
        return security;
    }

    public void setSecurity(Security security) {
        this.security = security;
    }

    public static class Ai {
        private String provider = "gemini";
        private boolean enabled = true;
        private String geminiApiKey = "";
        private String textModel = "gemini-2.5-flash";
        private String liveTranscriptionModel = "gemini-3.5-transcribe-live";
        private boolean voiceTranscriptionEnabled = true;

        public String getProvider() { return provider; }
        public void setProvider(String provider) { this.provider = provider; }
        public boolean isEnabled() { return enabled; }
        public void setEnabled(boolean enabled) { this.enabled = enabled; }
        public String getGeminiApiKey() { return geminiApiKey; }
        public void setGeminiApiKey(String geminiApiKey) { this.geminiApiKey = geminiApiKey; }
        public String getTextModel() { return textModel; }
        public void setTextModel(String textModel) { this.textModel = textModel; }
        public String getLiveTranscriptionModel() { return liveTranscriptionModel; }
        public void setLiveTranscriptionModel(String liveTranscriptionModel) { this.liveTranscriptionModel = liveTranscriptionModel; }
        public boolean isVoiceTranscriptionEnabled() { return voiceTranscriptionEnabled; }
        public void setVoiceTranscriptionEnabled(boolean voiceTranscriptionEnabled) { this.voiceTranscriptionEnabled = voiceTranscriptionEnabled; }

        public boolean hasValidApiKey() {
            return geminiApiKey != null && !geminiApiKey.isBlank() && !"not-configured".equals(geminiApiKey);
        }
    }

    public static class Security {
        private String jwtSecret;
        private long jwtExpirationMs = 86400000L;
        private String encryptionKey;
        private String corsAllowedOrigins = "http://localhost:5173";

        public String getJwtSecret() { return jwtSecret; }
        public void setJwtSecret(String jwtSecret) { this.jwtSecret = jwtSecret; }
        public long getJwtExpirationMs() { return jwtExpirationMs; }
        public void setJwtExpirationMs(long jwtExpirationMs) { this.jwtExpirationMs = jwtExpirationMs; }
        public String getEncryptionKey() { return encryptionKey; }
        public void setEncryptionKey(String encryptionKey) { this.encryptionKey = encryptionKey; }
        public String getCorsAllowedOrigins() { return corsAllowedOrigins; }
        public void setCorsAllowedOrigins(String corsAllowedOrigins) { this.corsAllowedOrigins = corsAllowedOrigins; }
    }
}
