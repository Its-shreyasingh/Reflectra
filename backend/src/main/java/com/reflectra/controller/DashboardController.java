package com.reflectra.controller;

import com.reflectra.dto.Dtos.*;
import com.reflectra.security.AuthUserPrincipal;
import com.reflectra.service.DashboardService;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/summary")
    public DashboardSummaryDto summary(@AuthenticationPrincipal AuthUserPrincipal principal) {
        return dashboardService.getSummary(principal.userId());
    }

    @GetMapping("/mood-trends")
    public List<MoodTrendPointDto> moodTrends(
            @AuthenticationPrincipal AuthUserPrincipal principal,
            @RequestParam(defaultValue = "7") int days
    ) {
        return dashboardService.getMoodTrends(principal.userId(), days);
    }

    @GetMapping("/themes")
    public List<ThemeCountDto> themes(@AuthenticationPrincipal AuthUserPrincipal principal) {
        return dashboardService.getThemes(principal.userId());
    }
}
