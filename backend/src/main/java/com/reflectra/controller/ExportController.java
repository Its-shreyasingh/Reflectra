package com.reflectra.controller;

import com.reflectra.security.AuthUserPrincipal;
import com.reflectra.service.ExportService;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/export")
public class ExportController {
    private final ExportService exportService;

    public ExportController(ExportService exportService) {
        this.exportService = exportService;
    }

    @GetMapping("/json")
    public ResponseEntity<byte[]> exportJson(@AuthenticationPrincipal AuthUserPrincipal principal) {
        byte[] data = exportService.exportUserJson(principal.userId());
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=reflectra-export.json")
                .contentType(MediaType.APPLICATION_JSON)
                .body(data);
    }
}
