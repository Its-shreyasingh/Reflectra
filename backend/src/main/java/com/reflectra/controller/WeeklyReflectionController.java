package com.reflectra.controller;

import com.reflectra.dto.Dtos.WeeklyReflectionDto;
import com.reflectra.security.AuthUserPrincipal;
import com.reflectra.service.WeeklyReflectionService;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/reflections/weekly")
public class WeeklyReflectionController {
    private final WeeklyReflectionService reflectionService;

    public WeeklyReflectionController(WeeklyReflectionService reflectionService) {
        this.reflectionService = reflectionService;
    }

    @GetMapping
    public List<WeeklyReflectionDto> list(@AuthenticationPrincipal AuthUserPrincipal principal) {
        return reflectionService.listForUser(principal.userId());
    }

    @PostMapping("/generate")
    public WeeklyReflectionDto generate(@AuthenticationPrincipal AuthUserPrincipal principal) {
        return reflectionService.generateForCurrentWeek(principal.userId(), true);
    }

    @GetMapping("/{id}/pdf")
    public ResponseEntity<byte[]> downloadPdf(
            @AuthenticationPrincipal AuthUserPrincipal principal,
            @PathVariable UUID id
    ) {
        byte[] pdf = reflectionService.generatePdf(principal.userId(), id);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=reflectra-weekly-reflection.pdf")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdf);
    }
}
