package com.reflectra.controller;

import com.reflectra.dto.Dtos.*;
import com.reflectra.security.AuthUserPrincipal;
import com.reflectra.service.UserService;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/users")
public class UserController {
    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/me")
    public AuthUserResponse me(@AuthenticationPrincipal AuthUserPrincipal principal) {
        return userService.getMe(principal.userId());
    }

    @PutMapping("/me")
    public AuthUserResponse updateProfile(
            @AuthenticationPrincipal AuthUserPrincipal principal,
            @Valid @RequestBody UpdateProfileRequest req
    ) {
        return userService.updateProfile(principal.userId(), req);
    }

    @PutMapping("/me/consents")
    public UserConsentsDto updateConsents(
            @AuthenticationPrincipal AuthUserPrincipal principal,
            @RequestBody UpdateConsentsRequest req
    ) {
        return userService.updateConsents(principal.userId(), req);
    }

    @PutMapping("/me/settings")
    public UserSettingsDto updateSettings(
            @AuthenticationPrincipal AuthUserPrincipal principal,
            @RequestBody UpdateSettingsRequest req
    ) {
        return userService.updateSettings(principal.userId(), req);
    }

    @PutMapping("/me/password")
    public Map<String, String> changePassword(
            @AuthenticationPrincipal AuthUserPrincipal principal,
            @Valid @RequestBody ChangePasswordRequest req
    ) {
        userService.changePassword(principal.userId(), req);
        return Map.of("status", "password_updated");
    }

    @DeleteMapping("/me")
    public Map<String, String> deleteAccount(
            @AuthenticationPrincipal AuthUserPrincipal principal,
            @Valid @RequestBody DeleteAccountRequest req
    ) {
        userService.deleteAccount(principal.userId(), req);
        return Map.of("status", "account_deleted");
    }
}
