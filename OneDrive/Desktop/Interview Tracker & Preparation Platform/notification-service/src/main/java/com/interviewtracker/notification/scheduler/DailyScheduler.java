package com.interviewtracker.notification.scheduler;

import com.interviewtracker.notification.entity.Notification;
import com.interviewtracker.notification.repository.NotificationRepository;
import com.interviewtracker.notification.repository.StreakRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;

@Component
@RequiredArgsConstructor
@Slf4j
public class DailyScheduler {

    private final NotificationRepository notificationRepository;
    private final StreakRepository streakRepository;
    private final JavaMailSender mailSender;
    private final RestTemplate restTemplate;

    @Value("${main.app.url}")
    private String mainAppUrl;

    // Runs every night at 8 PM
    @Scheduled(cron = "0 0 20 * * *")
    public void generateDailyNotifications() {
        log.info("Running daily notification job at {}", LocalDateTime.now());
        checkStaleApplications();
        checkUpcomingInterviews();
        checkWeeklyDSAProgress();
    }

    // Runs every Sunday at 9 AM
    @Scheduled(cron = "0 0 9 * * SUN")
    public void sendWeeklySummaryEmails() {
        log.info("Running weekly summary email job");
        // Fetch premium users from main app and send summary emails
        try {
            Object[] premiumUsers = restTemplate.getForObject(
                    mainAppUrl + "/api/internal/premium-users", Object[].class);
            if (premiumUsers != null) {
                for (Object userObj : premiumUsers) {
                    if (userObj instanceof Map<?, ?> userMap) {
                        String email = (String) userMap.get("email");
                        String name = (String) userMap.get("name");
                        if (email != null) {
                            sendWeeklySummaryEmail(email, name != null ? name : "there");
                        }
                    }
                }
            }
        } catch (Exception e) {
            log.warn("Could not fetch premium users from main app: {}", e.getMessage());
        }
    }

    private void checkStaleApplications() {
        // Creates in-app notifications for users whose applications haven't been updated in 7+ days
        // The notification service doesn't have direct access to interview data, so it just logs
        // In production: main app pushes stale data, or this calls main app's internal API
        log.info("Checking stale applications (placeholder — main app should push events)");
    }

    private void checkUpcomingInterviews() {
        log.info("Checking upcoming interviews (placeholder — main app should push events)");
    }

    private void checkWeeklyDSAProgress() {
        log.info("Checking weekly DSA progress (placeholder — main app should push events)");
    }

    public void sendStudyReminderEmail(String toEmail, String userName) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(toEmail);
            message.setSubject("Daily Study Reminder — Interview Tracker");
            message.setText("Hi " + userName + ",\n\n" +
                    "Don't forget to practice your DSA problems today!\n" +
                    "Consistency is key. Even 1 problem a day keeps your streak alive.\n\n" +
                    "Good luck!\n— Interview Tracker Team");
            mailSender.send(message);
            log.info("Study reminder sent to {}", toEmail);
        } catch (Exception e) {
            log.error("Failed to send study reminder to {}: {}", toEmail, e.getMessage());
        }
    }

    public void sendWeeklySummaryEmail(String toEmail, String userName) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(toEmail);
            message.setSubject("Your Weekly Interview Prep Summary");
            message.setText("Hi " + userName + ",\n\n" +
                    "Here's your weekly summary from Interview Tracker!\n\n" +
                    "Keep applying, keep practicing, and stay consistent.\n" +
                    "Check your dashboard for detailed stats.\n\n" +
                    "Good luck this week!\n— Interview Tracker Team");
            mailSender.send(message);
            log.info("Weekly summary sent to {}", toEmail);
        } catch (Exception e) {
            log.error("Failed to send weekly summary to {}: {}", toEmail, e.getMessage());
        }
    }
}
