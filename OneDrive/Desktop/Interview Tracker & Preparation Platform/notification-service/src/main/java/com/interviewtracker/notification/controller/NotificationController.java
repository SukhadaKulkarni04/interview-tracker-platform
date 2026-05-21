package com.interviewtracker.notification.controller;

import com.interviewtracker.notification.entity.Notification;
import com.interviewtracker.notification.entity.Streak;
import com.interviewtracker.notification.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequiredArgsConstructor
public class NotificationController {

    private final NotificationService notificationService;

    // ─── Internal endpoints — called by main-app ───────────────────────────

    @PostMapping("/api/notify/dsa-solved")
    public ResponseEntity<String> dsaSolved(@RequestBody Map<String, Long> body) {
        notificationService.handleDsaSolved(body.get("userId"));
        return ResponseEntity.ok("ok");
    }

    @PostMapping("/api/notify/interview-added")
    public ResponseEntity<String> interviewAdded(@RequestBody Map<String, Long> body) {
        notificationService.handleInterviewAdded(body.get("userId"));
        return ResponseEntity.ok("ok");
    }

    @PostMapping("/api/notify/round-scheduled")
    public ResponseEntity<String> roundScheduled(@RequestBody Map<String, Long> body) {
        notificationService.handleRoundScheduled(body.get("userId"));
        return ResponseEntity.ok("ok");
    }

    @PostMapping("/api/notify/premium-activated")
    public ResponseEntity<String> premiumActivated(@RequestBody Map<String, Long> body) {
        notificationService.handlePremiumActivated(body.get("userId"));
        return ResponseEntity.ok("ok");
    }

    // ─── Frontend-facing endpoints ─────────────────────────────────────────

    @GetMapping("/api/notifications/{userId}")
    public ResponseEntity<List<Notification>> getNotifications(@PathVariable Long userId) {
        return ResponseEntity.ok(notificationService.getNotifications(userId));
    }

    @PutMapping("/api/notifications/{id}/read")
    public ResponseEntity<String> markRead(@PathVariable Long id) {
        notificationService.markAsRead(id);
        return ResponseEntity.ok("ok");
    }

    @PutMapping("/api/notifications/read-all/{userId}")
    public ResponseEntity<String> markAllRead(@PathVariable Long userId) {
        notificationService.markAllAsRead(userId);
        return ResponseEntity.ok("ok");
    }

    @GetMapping("/api/streaks/{userId}")
    public ResponseEntity<List<Streak>> getStreaks(@PathVariable Long userId) {
        return ResponseEntity.ok(notificationService.getStreaks(userId));
    }
}
