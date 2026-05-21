package com.interviewtracker.app.service;

import com.interviewtracker.app.dto.ProgressRequest;
import com.interviewtracker.app.entity.DsaProblem;
import com.interviewtracker.app.entity.DsaProblem.Difficulty;
import com.interviewtracker.app.entity.User;
import com.interviewtracker.app.entity.UserProblemProgress;
import com.interviewtracker.app.repository.DsaProblemRepository;
import com.interviewtracker.app.repository.UserProblemProgressRepository;
import com.interviewtracker.app.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.util.*;

@Service
@RequiredArgsConstructor
@Slf4j
public class DsaService {

    private final DsaProblemRepository problemRepository;
    private final UserProblemProgressRepository progressRepository;
    private final UserRepository userRepository;
    private final RestTemplate restTemplate;

    @Value("${notification.service.url}")
    private String notificationServiceUrl;

    private User getUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public List<DsaProblem> getProblems(String topic, String difficulty) {
        if (topic != null && difficulty != null) {
            return problemRepository.findByTopicAndDifficulty(topic, Difficulty.valueOf(difficulty.toUpperCase()));
        }
        if (topic != null) return problemRepository.findByTopic(topic);
        if (difficulty != null) return problemRepository.findByDifficulty(Difficulty.valueOf(difficulty.toUpperCase()));
        return problemRepository.findAll();
    }

    @Transactional
    public UserProblemProgress updateProgress(String email, Long problemId, ProgressRequest request) {
        User user = getUser(email);
        DsaProblem problem = problemRepository.findById(problemId)
                .orElseThrow(() -> new RuntimeException("Problem not found"));

        UserProblemProgress progress = progressRepository
                .findByUserIdAndProblemId(user.getId(), problemId)
                .orElseGet(() -> {
                    UserProblemProgress p = new UserProblemProgress();
                    p.setUser(user);
                    p.setProblem(problem);
                    return p;
                });

        boolean wasSolved = Boolean.TRUE.equals(progress.getIsSolved());

        if (request.getIsSolved() != null) progress.setIsSolved(request.getIsSolved());
        if (request.getNotes() != null) progress.setNotes(request.getNotes());
        if (request.getRevisionCount() != null) progress.setRevisionCount(request.getRevisionCount());
        progress.setLastAttempted(LocalDateTime.now());

        UserProblemProgress saved = progressRepository.save(progress);

        // Notify if newly solved (not just a re-save)
        if (!wasSolved && Boolean.TRUE.equals(saved.getIsSolved())) {
            try {
                restTemplate.postForObject(
                        notificationServiceUrl + "/api/notify/dsa-solved",
                        new HashMap<>(Map.of("userId", user.getId())),
                        String.class
                );
            } catch (Exception e) {
                log.warn("Notification service unavailable: {}", e.getMessage());
            }
        }

        return saved;
    }

    public List<Map<String, Object>> getProgressSummary(String email) {
        User user = getUser(email);
        List<Object[]> rows = progressRepository.countSolvedByTopic(user.getId());
        List<Map<String, Object>> summary = new ArrayList<>();
        for (Object[] row : rows) {
            Map<String, Object> entry = new HashMap<>();
            entry.put("topic", row[0]);
            entry.put("solvedCount", row[1]);
            summary.add(entry);
        }
        return summary;
    }
}
