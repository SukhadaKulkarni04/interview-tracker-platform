package com.interviewtracker.app.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalTime;

@Entity
@Table(name = "notification_preferences")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NotificationPreferences {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    @Column(name = "email_reminders")
    private Boolean emailReminders = false;

    @Column(name = "study_reminders")
    private Boolean studyReminders = false;

    @Column(name = "daily_reminder_time")
    private LocalTime dailyReminderTime = LocalTime.of(20, 0, 0);

    @Column(name = "timezone", length = 50)
    private String timezone = "Asia/Kolkata";
}
