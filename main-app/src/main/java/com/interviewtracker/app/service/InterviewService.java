package com.interviewtracker.app.service;

import com.interviewtracker.app.dto.InterviewRequest;
import com.interviewtracker.app.dto.InterviewRoundRequest;
import com.interviewtracker.app.entity.Interview;
import com.interviewtracker.app.entity.Interview.Status;
import com.interviewtracker.app.entity.InterviewRound;
import com.interviewtracker.app.entity.User;
import com.interviewtracker.app.repository.InterviewRepository;
import com.interviewtracker.app.repository.InterviewRoundRepository;
import com.interviewtracker.app.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestTemplate;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class InterviewService {

    private final InterviewRepository interviewRepository;
    private final InterviewRoundRepository roundRepository;
    private final UserRepository userRepository;
    private final RestTemplate restTemplate;

    @Value("${notification.service.url}")
    private String notificationServiceUrl;

    private User getUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @Transactional
    public Interview addInterview(String email, InterviewRequest request) {
        User user = getUser(email);
        Interview interview = new Interview();
        interview.setUser(user);
        interview.setCompanyName(request.getCompanyName());
        interview.setRole(request.getRole());
        interview.setStatus(request.getStatus() != null ? request.getStatus() : Status.APPLIED);
        interview.setAppliedDate(request.getAppliedDate());
        interview.setJobUrl(request.getJobUrl());
        interview.setNotes(request.getNotes());
        Interview saved = interviewRepository.save(interview);

        // Notify notification service — wrapped in try-catch so main app keeps running if service is down
        try {
            restTemplate.postForObject(
                    notificationServiceUrl + "/api/notify/interview-added",
                    new java.util.HashMap<>(java.util.Map.of("userId", user.getId())),
                    String.class
            );
        } catch (Exception e) {
            log.warn("Notification service unavailable: {}", e.getMessage());
        }

        return saved;
    }

    public List<Interview> getInterviews(String email, String status, String company) {
        User user = getUser(email);
        if (status != null && !status.isBlank()) {
            return interviewRepository.findByUserIdAndStatus(user.getId(), Status.valueOf(status.toUpperCase()));
        }
        if (company != null && !company.isBlank()) {
            return interviewRepository.findByUserIdAndCompanyNameContainingIgnoreCase(user.getId(), company);
        }
        return interviewRepository.findByUserId(user.getId());
    }

    public Interview getInterview(String email, Long id) {
        User user = getUser(email);
        Interview interview = interviewRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Interview not found"));
        if (!interview.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Access denied");
        }
        return interview;
    }

    @Transactional
    public Interview updateInterview(String email, Long id, InterviewRequest request) {
        Interview interview = getInterview(email, id);
        if (request.getCompanyName() != null) interview.setCompanyName(request.getCompanyName());
        if (request.getRole() != null) interview.setRole(request.getRole());
        if (request.getStatus() != null) interview.setStatus(request.getStatus());
        if (request.getAppliedDate() != null) interview.setAppliedDate(request.getAppliedDate());
        if (request.getJobUrl() != null) interview.setJobUrl(request.getJobUrl());
        if (request.getNotes() != null) interview.setNotes(request.getNotes());
        return interviewRepository.save(interview);
    }

    @Transactional
    public void deleteInterview(String email, Long id) {
        Interview interview = getInterview(email, id);
        interviewRepository.delete(interview);
    }

    @Transactional
    public InterviewRound addRound(String email, Long interviewId, InterviewRoundRequest request) {
        Interview interview = getInterview(email, interviewId);
        InterviewRound round = new InterviewRound();
        round.setInterview(interview);
        round.setRoundType(request.getRoundType());
        round.setScheduledAt(request.getScheduledAt());
        round.setOutcome(request.getOutcome() != null ? request.getOutcome() : InterviewRound.Outcome.PENDING);
        round.setFeedback(request.getFeedback());
        InterviewRound saved = roundRepository.save(round);

        // Notify notification service about scheduled round
        try {
            restTemplate.postForObject(
                    notificationServiceUrl + "/api/notify/round-scheduled",
                    new java.util.HashMap<>(java.util.Map.of("userId", interview.getUser().getId())),
                    String.class
            );
        } catch (Exception e) {
            log.warn("Notification service unavailable: {}", e.getMessage());
        }

        return saved;
    }

    public List<InterviewRound> getRounds(String email, Long interviewId) {
        getInterview(email, interviewId); // verify ownership
        return roundRepository.findByInterviewId(interviewId);
    }

    @Transactional
    public InterviewRound updateRound(String email, Long interviewId, Long roundId, InterviewRoundRequest request) {
        getInterview(email, interviewId); // verify ownership
        InterviewRound round = roundRepository.findById(roundId)
                .orElseThrow(() -> new RuntimeException("Round not found"));
        if (request.getRoundType() != null) round.setRoundType(request.getRoundType());
        if (request.getScheduledAt() != null) round.setScheduledAt(request.getScheduledAt());
        if (request.getOutcome() != null) round.setOutcome(request.getOutcome());
        if (request.getFeedback() != null) round.setFeedback(request.getFeedback());
        return roundRepository.save(round);
    }

    @Transactional
    public void deleteRound(String email, Long interviewId, Long roundId) {
        getInterview(email, interviewId); // verify ownership
        InterviewRound round = roundRepository.findById(roundId)
                .orElseThrow(() -> new RuntimeException("Round not found"));
        roundRepository.delete(round);
    }
}
