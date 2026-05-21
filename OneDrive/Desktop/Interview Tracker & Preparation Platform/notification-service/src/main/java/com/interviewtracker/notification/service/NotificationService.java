package com.interviewtracker.notification.service;

import com.interviewtracker.notification.entity.Notification;
import com.interviewtracker.notification.entity.Streak;
import com.interviewtracker.notification.repository.NotificationRepository;
import com.interviewtracker.notification.repository.StreakRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Slf4j
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final StreakRepository streakRepository;

    public void createNotification(Long userId, String message, String type) {
        Notification notification = new Notification();
        notification.setUserId(userId);
        notification.setMessage(message);
        notification.setType(type);
        notificationRepository.save(notification);
        log.info("Notification created for user {}: {}", userId, message);
    }

    @Transactional
    public void handleDsaSolved(Long userId) {
        createNotification(userId, "Great job! You solved a DSA problem. Keep the streak going!", "DSA_SOLVED");
        updateStreak(userId, "DSA");
    }

    @Transactional
    public void handleInterviewAdded(Long userId) {
        createNotification(userId, "New job application added. Good luck with your job search!", "INTERVIEW_ADDED");
        updateStreak(userId, "APPLICATION");
    }

    @Transactional
    public void handleRoundScheduled(Long userId) {
        createNotification(userId, "Interview round scheduled. Make sure you're prepared!", "ROUND_SCHEDULED");
    }

    @Transactional
    public void handlePremiumActivated(Long userId) {
        createNotification(userId, "Welcome to Premium! You now have access to all features including email reminders.", "PREMIUM_ACTIVATED");
    }

    public List<Notification> getNotifications(Long userId) {
        return notificationRepository.findByUserIdAndIsReadFalseOrderByCreatedAtDesc(userId);
    }

    @Transactional
    public void markAsRead(Long notificationId) {
        notificationRepository.findById(notificationId).ifPresent(n -> {
            n.setIsRead(true);
            notificationRepository.save(n);
        });
    }

    @Transactional
    public void markAllAsRead(Long userId) {
        List<Notification> notifications = notificationRepository.findByUserIdOrderByCreatedAtDesc(userId);
        notifications.forEach(n -> n.setIsRead(true));
        notificationRepository.saveAll(notifications);
    }

    public List<Streak> getStreaks(Long userId) {
        return streakRepository.findByUserId(userId);
    }

    private void updateStreak(Long userId, String streakType) {
        Streak streak = streakRepository.findByUserIdAndStreakType(userId, streakType)
                .orElseGet(() -> {
                    Streak s = new Streak();
                    s.setUserId(userId);
                    s.setStreakType(streakType);
                    return s;
                });

        LocalDate today = LocalDate.now();
        LocalDate last = streak.getLastActivityDate();

        if (last == null) {
            // First activity ever
            streak.setCurrentCount(1);
        } else if (last.equals(today)) {
            // Already counted today — don't double-count
            return;
        } else if (last.equals(today.minusDays(1))) {
            // Consecutive day — extend streak
            streak.setCurrentCount(streak.getCurrentCount() + 1);
        } else {
            // Streak broken — reset to 1
            streak.setCurrentCount(1);
        }

        streak.setLastActivityDate(today);
        if (streak.getCurrentCount() > streak.getLongestCount()) {
            streak.setLongestCount(streak.getCurrentCount());
        }

        streakRepository.save(streak);
    }
}
