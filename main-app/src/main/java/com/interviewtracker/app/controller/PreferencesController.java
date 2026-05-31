package com.interviewtracker.app.controller;

import com.interviewtracker.app.dto.PreferencesRequest;
import com.interviewtracker.app.entity.NotificationPreferences;
import com.interviewtracker.app.service.PreferencesService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/preferences")
@RequiredArgsConstructor
public class PreferencesController {

    private final PreferencesService preferencesService;

    @GetMapping
    public ResponseEntity<NotificationPreferences> get(@AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(preferencesService.getPreferences(userDetails.getUsername()));
    }

    @PutMapping
    public ResponseEntity<NotificationPreferences> update(@AuthenticationPrincipal UserDetails userDetails,
                                                           @RequestBody PreferencesRequest request) {
        return ResponseEntity.ok(preferencesService.updatePreferences(userDetails.getUsername(), request));
    }
}
