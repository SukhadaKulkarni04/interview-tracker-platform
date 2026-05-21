package com.interviewtracker.app.controller;

import com.interviewtracker.app.dto.InterviewRequest;
import com.interviewtracker.app.dto.InterviewRoundRequest;
import com.interviewtracker.app.entity.Interview;
import com.interviewtracker.app.entity.InterviewRound;
import com.interviewtracker.app.service.InterviewService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/interviews")
@RequiredArgsConstructor
public class InterviewController {

    private final InterviewService interviewService;

    @PostMapping
    public ResponseEntity<Interview> add(@AuthenticationPrincipal UserDetails userDetails,
                                         @Valid @RequestBody InterviewRequest request) {
        return ResponseEntity.ok(interviewService.addInterview(userDetails.getUsername(), request));
    }

    @GetMapping
    public ResponseEntity<List<Interview>> getAll(@AuthenticationPrincipal UserDetails userDetails,
                                                   @RequestParam(required = false) String status,
                                                   @RequestParam(required = false) String company) {
        return ResponseEntity.ok(interviewService.getInterviews(userDetails.getUsername(), status, company));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Interview> getOne(@AuthenticationPrincipal UserDetails userDetails,
                                             @PathVariable Long id) {
        return ResponseEntity.ok(interviewService.getInterview(userDetails.getUsername(), id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Interview> update(@AuthenticationPrincipal UserDetails userDetails,
                                             @PathVariable Long id,
                                             @RequestBody InterviewRequest request) {
        return ResponseEntity.ok(interviewService.updateInterview(userDetails.getUsername(), id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@AuthenticationPrincipal UserDetails userDetails,
                                        @PathVariable Long id) {
        interviewService.deleteInterview(userDetails.getUsername(), id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/rounds")
    public ResponseEntity<InterviewRound> addRound(@AuthenticationPrincipal UserDetails userDetails,
                                                    @PathVariable Long id,
                                                    @RequestBody InterviewRoundRequest request) {
        return ResponseEntity.ok(interviewService.addRound(userDetails.getUsername(), id, request));
    }

    @GetMapping("/{id}/rounds")
    public ResponseEntity<List<InterviewRound>> getRounds(@AuthenticationPrincipal UserDetails userDetails,
                                                           @PathVariable Long id) {
        return ResponseEntity.ok(interviewService.getRounds(userDetails.getUsername(), id));
    }

    @PutMapping("/{id}/rounds/{rid}")
    public ResponseEntity<InterviewRound> updateRound(@AuthenticationPrincipal UserDetails userDetails,
                                                       @PathVariable Long id,
                                                       @PathVariable Long rid,
                                                       @RequestBody InterviewRoundRequest request) {
        return ResponseEntity.ok(interviewService.updateRound(userDetails.getUsername(), id, rid, request));
    }

    @DeleteMapping("/{id}/rounds/{rid}")
    public ResponseEntity<Void> deleteRound(@AuthenticationPrincipal UserDetails userDetails,
                                             @PathVariable Long id,
                                             @PathVariable Long rid) {
        interviewService.deleteRound(userDetails.getUsername(), id, rid);
        return ResponseEntity.noContent().build();
    }
}
