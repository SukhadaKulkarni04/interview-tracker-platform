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

        // Total problems per topic
        List<Object[]> totals = problemRepository.countByTopic();
        Map<String, Long> totalMap = new HashMap<>();
        for (Object[] row : totals) {
            totalMap.put((String) row[0], (Long) row[1]);
        }

        // Solved problems per topic for this user
        List<Object[]> solved = progressRepository.countSolvedByTopic(user.getId());
        Map<String, Long> solvedMap = new HashMap<>();
        for (Object[] row : solved) {
            solvedMap.put((String) row[0], (Long) row[1]);
        }

        // Merge: show every topic, defaulting solvedCount to 0
        List<Map<String, Object>> summary = new ArrayList<>();
        for (Map.Entry<String, Long> e : totalMap.entrySet()) {
            Map<String, Object> entry = new HashMap<>();
            entry.put("topic", e.getKey());
            entry.put("totalCount", e.getValue());
            entry.put("solvedCount", solvedMap.getOrDefault(e.getKey(), 0L));
            summary.add(entry);
        }
        return summary;
    }

    // Returns per-problem solved status for the logged-in user — used to restore
    // checkbox state when the DSA page loads.
    public List<Map<String, Object>> getUserProgressDetail(String email) {
        User user = getUser(email);
        List<UserProblemProgress> allProgress = progressRepository.findByUserId(user.getId());
        List<Map<String, Object>> result = new ArrayList<>();
        for (UserProblemProgress p : allProgress) {
            Map<String, Object> entry = new HashMap<>();
            entry.put("problemId", p.getProblem().getId());
            entry.put("isSolved", Boolean.TRUE.equals(p.getIsSolved()));
            entry.put("revisionCount", p.getRevisionCount());
            entry.put("notes", p.getNotes());
            result.add(entry);
        }
        return result;
    }
}
