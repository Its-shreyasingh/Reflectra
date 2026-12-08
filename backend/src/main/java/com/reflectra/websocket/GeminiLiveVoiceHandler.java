package com.reflectra.websocket;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.reflectra.config.ReflectraProperties;
import com.reflectra.repository.UserConsentRepository;
import com.reflectra.repository.UserSettingsRepository;
import com.reflectra.security.JwtService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.TextWebSocketHandler;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.WebSocket;
import java.nio.ByteBuffer;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.CompletionStage;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Authenticated WebSocket proxy bridging the React client to Google's Gemini Live API
 * (BidiGenerateContent) for real-time speech-to-text without exposing the API key.
 * Never logs audio or transcript contents.
 */
@Component
public class GeminiLiveVoiceHandler extends TextWebSocketHandler {
    private static final Logger log = LoggerFactory.getLogger(GeminiLiveVoiceHandler.class);
    private static final String GEMINI_WS_URL =
            "wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent?key=";

    private final JwtService jwtService;
    private final UserConsentRepository consentRepository;
    private final UserSettingsRepository settingsRepository;
    private final ReflectraProperties properties;
    private final ObjectMapper objectMapper;
    private final HttpClient httpClient = HttpClient.newHttpClient();

    private final Map<String, WebSocket> upstreamSockets = new ConcurrentHashMap<>();
    private final Map<String, StringBuilder> upstreamBuffers = new ConcurrentHashMap<>();

    public GeminiLiveVoiceHandler(
            JwtService jwtService,
            UserConsentRepository consentRepository,
            UserSettingsRepository settingsRepository,
            ReflectraProperties properties,
            ObjectMapper objectMapper
    ) {
        this.jwtService = jwtService;
        this.consentRepository = consentRepository;
        this.settingsRepository = settingsRepository;
        this.properties = properties;
        this.objectMapper = objectMapper;
    }

    @Override
    public void afterConnectionEstablished(WebSocketSession session) throws Exception {
        String token = extractQueryParam(session.getUri(), "token");
        if (token == null || !jwtService.isValid(token)) {
            sendErrorAndClose(session, "Unauthorized: valid JWT required.");
            return;
        }

        UUID userId = jwtService.extractUserId(token);
        var settings = settingsRepository.findByUserId(userId).orElse(null);
        var consent = consentRepository.findByUserId(userId).orElse(null);

        if (settings != null && settings.isPrivateMode()) {
            sendErrorAndClose(session, "Cloud voice transcription is unavailable while Private Mode is enabled.");
            return;
        }
        if (consent == null || !consent.isVoiceTranscriptionConsent()) {
            sendErrorAndClose(session, "Explicit voice transcription consent is required.");
            return;
        }
        if (!properties.getAi().isVoiceTranscriptionEnabled() || !properties.getAi().hasValidApiKey()) {
            sendErrorAndClose(session, "Gemini Live voice transcription is not configured on the backend.");
            return;
        }

        String model = properties.getAi().getLiveTranscriptionModel();
        String uri = GEMINI_WS_URL + properties.getAi().getGeminiApiKey();

        upstreamBuffers.put(session.getId(), new StringBuilder());
        httpClient.newWebSocketBuilder()
                .buildAsync(URI.create(uri), new GeminiUpstreamListener(session))
                .thenAccept(upstream -> {
                    upstreamSockets.put(session.getId(), upstream);
                    sendSetupMessage(upstream, model, session);
                })
                .exceptionally(ex -> {
                    log.warn("Failed to connect to Gemini Live API for session {}", session.getId());
                    sendErrorAndCloseSafe(session, "Could not connect to Gemini Live service. Please retry.");
                    return null;
                });
    }

    @Override
    protected void handleTextMessage(WebSocketSession session, TextMessage message) throws Exception {
        JsonNode node = objectMapper.readTree(message.getPayload());
        String type = node.path("type").asText("");

        if ("stop".equals(type)) {
            closeUpstream(session.getId());
            return;
        }

        if ("audio".equals(type)) {
            WebSocket upstream = upstreamSockets.get(session.getId());
            if (upstream == null) return;

            String data = node.path("data").asText("");
            String mimeType = node.path("mimeType").asText("audio/pcm;rate=16000");
            if (data.isEmpty()) return;

            String payload = objectMapper.writeValueAsString(Map.of(
                    "realtimeInput", Map.of(
                            "mediaChunks", new Object[]{
                                    Map.of("mimeType", mimeType, "data", data)
                            }
                    )
            ));
            upstream.sendText(payload, true);
        }
    }

    @Override
    public void afterConnectionClosed(WebSocketSession session, CloseStatus status) {
        closeUpstream(session.getId());
    }

    private void sendSetupMessage(WebSocket upstream, String model, WebSocketSession clientSession) {
        try {
            String modelPath = model.startsWith("models/") ? model : "models/" + model;
            String setup = objectMapper.writeValueAsString(Map.of(
                    "setup", Map.of(
                            "model", modelPath,
                            "generationConfig", Map.of(
                                    "responseModalities", new String[]{"TEXT"}
                            ),
                            "inputAudioTranscription", Map.of(),
                            "systemInstruction", Map.of(
                                    "parts", new Object[]{
                                            Map.of("text",
                                                    "Transcribe the user's speech verbatim in its original spoken language "
                                                            + "(Hindi, English, or Hinglish code-switching). "
                                                            + "Do not translate Hinglish into English. "
                                                            + "Do not invent or add unspoken words.")
                                    }
                            )
                    )
            ));
            log.info("Sending Gemini Live setup for model {}", modelPath);
            upstream.sendText(setup, true);
        } catch (Exception e) {
            sendErrorAndCloseSafe(clientSession, "Failed to initialize Gemini Live session.");
        }
    }

    private void closeUpstream(String sessionId) {
        upstreamBuffers.remove(sessionId);
        WebSocket upstream = upstreamSockets.remove(sessionId);
        if (upstream != null) {
            try {
                upstream.sendClose(WebSocket.NORMAL_CLOSURE, "Client stopped");
            } catch (Exception ignored) {}
        }
    }

    private void sendErrorAndClose(WebSocketSession session, String msg) throws Exception {
        if (session.isOpen()) {
            session.sendMessage(new TextMessage(objectMapper.writeValueAsString(
                    Map.of("type", "error", "message", msg)
            )));
            session.close(CloseStatus.POLICY_VIOLATION);
        }
    }

    private void sendErrorAndCloseSafe(WebSocketSession session, String msg) {
        try {
            sendErrorAndClose(session, msg);
        } catch (Exception ignored) {}
    }

    private String extractQueryParam(URI uri, String key) {
        if (uri == null || uri.getQuery() == null) return null;
        for (String pair : uri.getQuery().split("&")) {
            int idx = pair.indexOf('=');
            if (idx > 0 && pair.substring(0, idx).equals(key)) {
                return java.net.URLDecoder.decode(pair.substring(idx + 1), java.nio.charset.StandardCharsets.UTF_8);
            }
        }
        return null;
    }

    private class GeminiUpstreamListener implements WebSocket.Listener {
        private final WebSocketSession clientSession;

        GeminiUpstreamListener(WebSocketSession clientSession) {
            this.clientSession = clientSession;
        }

        @Override
        public void onOpen(WebSocket webSocket) {
            webSocket.request(1);
        }

        @Override
        public CompletionStage<?> onText(WebSocket webSocket, CharSequence data, boolean last) {
            StringBuilder buf = upstreamBuffers.get(clientSession.getId());
            if (buf != null) {
                buf.append(data);
                if (last) {
                    String fullJson = buf.toString();
                    buf.setLength(0);
                    handleGeminiMessage(fullJson);
                }
            }
            webSocket.request(1);
            return null;
        }

        @Override
        public CompletionStage<?> onBinary(WebSocket webSocket, ByteBuffer data, boolean last) {
            String chunk = java.nio.charset.StandardCharsets.UTF_8.decode(data).toString();
            StringBuilder buf = upstreamBuffers.get(clientSession.getId());
            if (buf != null) {
                buf.append(chunk);
                if (last) {
                    String fullJson = buf.toString();
                    buf.setLength(0);
                    handleGeminiMessage(fullJson);
                }
            }
            webSocket.request(1);
            return null;
        }

        @Override
        public void onError(WebSocket webSocket, Throwable error) {
            log.warn("Gemini Live upstream error for session {}: {}", clientSession.getId(), error.getMessage());
            sendErrorAndCloseSafe(clientSession, "Gemini Live connection interrupted: " + error.getMessage());
        }

        @Override
        public CompletionStage<?> onClose(WebSocket webSocket, int statusCode, String reason) {
            log.info("Gemini Live upstream closed ({}): {}", statusCode, reason);
            if (statusCode != WebSocket.NORMAL_CLOSURE && clientSession.isOpen()) {
                sendErrorAndCloseSafe(clientSession,
                        "Gemini Live closed (" + statusCode + "): " + (reason == null || reason.isBlank() ? "Session ended by Gemini API" : reason));
            }
            closeUpstream(clientSession.getId());
            return null;
        }

        private void handleGeminiMessage(String raw) {
            if (!clientSession.isOpen()) return;
            try {
                JsonNode root = objectMapper.readTree(raw);
                if (root.has("setupComplete")) {
                    log.info("Gemini Live setupComplete for session {}", clientSession.getId());
                    clientSession.sendMessage(new TextMessage(objectMapper.writeValueAsString(
                            Map.of("type", "session_ready")
                    )));
                    return;
                }

                if (root.has("error")) {
                    String errMsg = root.path("error").path("message").asText("Gemini Live API error.");
                    log.warn("Gemini Live API returned error: {}", errMsg);
                    sendErrorAndCloseSafe(clientSession, errMsg);
                    return;
                }

                JsonNode serverContent = root.path("serverContent");
                if (!serverContent.isMissingNode()) {
                    boolean turnComplete = serverContent.path("turnComplete").asBoolean(false);
                    StringBuilder textOut = new StringBuilder();

                    JsonNode inputTrans = serverContent.path("inputTranscription").path("text");
                    JsonNode outputTrans = serverContent.path("outputTranscription").path("text");
                    if (!inputTrans.isMissingNode() && !inputTrans.asText().isBlank()) {
                        textOut.append(inputTrans.asText());
                    } else if (!outputTrans.isMissingNode() && !outputTrans.asText().isBlank()) {
                        textOut.append(outputTrans.asText());
                    } else {
                        JsonNode parts = serverContent.path("modelTurn").path("parts");
                        if (parts.isArray()) {
                            for (JsonNode p : parts) {
                                String t = p.path("text").asText("");
                                if (!t.isBlank()) textOut.append(t);
                            }
                        }
                    }

                    if (!textOut.isEmpty() || turnComplete) {
                        clientSession.sendMessage(new TextMessage(objectMapper.writeValueAsString(
                                Map.of(
                                        "type", "transcript",
                                        "text", textOut.toString(),
                                        "isFinal", turnComplete
                                )
                        )));
                    }
                }
            } catch (Exception ignored) {}
        }
    }
}
