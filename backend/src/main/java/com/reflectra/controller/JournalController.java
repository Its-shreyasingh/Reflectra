package com.reflectra.controller;

import com.reflectra.dto.Dtos.*;
import com.reflectra.security.AuthUserPrincipal;
import com.reflectra.service.JournalService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/entries")
public class JournalController {
    private final JournalService journalService;

    public JournalController(JournalService journalService) {
        this.journalService = journalService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public JournalEntryDto create(
            @AuthenticationPrincipal AuthUserPrincipal principal,
            @Valid @RequestBody JournalEntryRequest req
    ) {
        return journalService.create(principal.userId(), req);
    }

    @GetMapping
    public PageResponse<JournalEntryDto> list(
            @AuthenticationPrincipal AuthUserPrincipal principal,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String emotion,
            @RequestParam(required = false) String tag,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fromDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate toDate,
            @RequestParam(defaultValue = "newest") String sort,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        return journalService.list(principal.userId(), search, emotion, tag, fromDate, toDate, sort, page, size);
    }

    @GetMapping("/{id}")
    public JournalEntryDto get(
            @AuthenticationPrincipal AuthUserPrincipal principal,
            @PathVariable UUID id
    ) {
        return journalService.getById(principal.userId(), id);
    }

    @PutMapping("/{id}")
    public JournalEntryDto update(
            @AuthenticationPrincipal AuthUserPrincipal principal,
            @PathVariable UUID id,
            @Valid @RequestBody JournalEntryRequest req
    ) {
        return journalService.update(principal.userId(), id, req);
    }

    @DeleteMapping("/{id}")
    public Map<String, String> delete(
            @AuthenticationPrincipal AuthUserPrincipal principal,
            @PathVariable UUID id
    ) {
        journalService.delete(principal.userId(), id);
        return Map.of("status", "deleted");
    }

    @PostMapping("/{id}/analyze")
    public JournalEntryDto analyze(
            @AuthenticationPrincipal AuthUserPrincipal principal,
            @PathVariable UUID id
    ) {
        return journalService.triggerAnalysis(principal.userId(), id);
    }

    @GetMapping("/{id}/analysis")
    public MoodAnalysisDto getAnalysis(
            @AuthenticationPrincipal AuthUserPrincipal principal,
            @PathVariable UUID id
    ) {
        return journalService.getAnalysis(principal.userId(), id);
    }
}
