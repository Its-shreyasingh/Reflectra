package com.reflectra.websocket;

import com.reflectra.config.ReflectraProperties;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.socket.config.annotation.EnableWebSocket;
import org.springframework.web.socket.config.annotation.WebSocketConfigurer;
import org.springframework.web.socket.config.annotation.WebSocketHandlerRegistry;

@Configuration
@EnableWebSocket
public class WebSocketConfig implements WebSocketConfigurer {
    private final GeminiLiveVoiceHandler voiceHandler;
    private final ReflectraProperties properties;

    public WebSocketConfig(GeminiLiveVoiceHandler voiceHandler, ReflectraProperties properties) {
        this.voiceHandler = voiceHandler;
        this.properties = properties;
    }

    @Override
    public void registerWebSocketHandlers(WebSocketHandlerRegistry registry) {
        String[] origins = properties.getSecurity().getCorsAllowedOrigins().split(",");
        registry.addHandler(voiceHandler, "/ws/voice-transcription")
                .setAllowedOrigins(origins);
    }
}
