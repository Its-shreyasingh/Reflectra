package com.reflectra.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.reflectra.dto.Dtos.AuthUserResponse;
import com.reflectra.dto.Dtos.JournalEntryDto;
import com.reflectra.dto.Dtos.WeeklyReflectionDto;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class ExportService {
    private final UserService userService;
    private final JournalService journalService;
    private final WeeklyReflectionService weeklyReflectionService;
    private final ObjectMapper objectMapper;

    public ExportService(
            UserService userService,
            JournalService journalService,
            WeeklyReflectionService weeklyReflectionService,
            ObjectMapper objectMapper
    ) {
        this.userService = userService;
        this.journalService = journalService;
        this.weeklyReflectionService = weeklyReflectionService;
        this.objectMapper = objectMapper;
    }

    @Transactional(readOnly = true)
    public byte[] exportUserJson(UUID userId) {
        AuthUserResponse user = userService.getMe(userId);
        List<JournalEntryDto> entries = journalService.list(userId, null, null, null, null, null, "newest", 0, 1000).content();
        List<WeeklyReflectionDto> reflections = weeklyReflectionService.listForUser(userId);

        Map<String, Object> payload = new LinkedHashMap<>();
        payload.put("exportedAt", Instant.now().toString());
        payload.put("platform", "Reflectra");
        payload.put("user", user);
        payload.put("journalEntries", entries);
        payload.put("weeklyReflections", reflections);

        try {
            return objectMapper.writerWithDefaultPrettyPrinter().writeValueAsBytes(payload);
        } catch (Exception e) {
            throw new IllegalStateException("Failed to serialize JSON export", e);
        }
    }
}
