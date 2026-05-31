package com.interviewtracker.app.controller;

import com.interviewtracker.app.dto.ProgressRequest;
import com.interviewtracker.app.entity.DsaProblem;
import com.interviewtracker.app.entity.UserProblemProgress;
import com.interviewtracker.app.service.DsaService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/dsa")
@RequiredArgsConstructor
public class DsaController {

    private final DsaService dsaService;

    @GetMapping("/problems")
    public ResponseEntity<List<DsaProblem>> getProblems(@RequestParam(required = false) String topic,
                                                         @RequestParam(required = false) String difficulty) {
        return ResponseEntity.ok(dsaService.getProblems(topic, difficulty));
    }

    @PutMapping("/progress/{problemId}")
    public ResponseEntity<UserProblemProgress> updateProgress(@AuthenticationPrincipal UserDetails userDetails,
                                                               @PathVariable Long problemId,
                                                               @RequestBody ProgressRequest request) {
        return ResponseEntity.ok(dsaService.updateProgress(userDetails.getUsername(), problemId, request));
    }

    @GetMapping("/progress")
    public ResponseEntity<List<Map<String, Object>>> getProgressSummary(@AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(dsaService.getProgressSummary(userDetails.getUsername()));
    }

    // Per-problem solved status — called on DSA page mount to restore checkboxes
    @GetMapping("/my-progress")
    public ResponseEntity<List<Map<String, Object>>> getUserProgressDetail(@AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(dsaService.getUserProgressDetail(userDetails.getUsername()));
    }
}
