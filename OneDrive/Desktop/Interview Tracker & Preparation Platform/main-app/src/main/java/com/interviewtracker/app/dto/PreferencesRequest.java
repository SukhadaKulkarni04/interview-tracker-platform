package com.interviewtracker.app.dto;

import lombok.Data;

import java.time.LocalTime;

@Data
public class PreferencesRequest {
    private Boolean emailReminders;
    private Boolean studyReminders;
    private LocalTime dailyReminderTime;
    private String timezone;
}
