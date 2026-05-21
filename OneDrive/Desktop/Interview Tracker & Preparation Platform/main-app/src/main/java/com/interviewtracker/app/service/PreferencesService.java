package com.interviewtracker.app.service;

import com.interviewtracker.app.dto.PreferencesRequest;
import com.interviewtracker.app.entity.NotificationPreferences;
import com.interviewtracker.app.entity.User;
import com.interviewtracker.app.repository.NotificationPreferencesRepository;
import com.interviewtracker.app.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class PreferencesService {

    private final NotificationPreferencesRepository prefsRepository;
    private final UserRepository userRepository;

    private User getUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public NotificationPreferences getPreferences(String email) {
        User user = getUser(email);
        return prefsRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Preferences not found"));
    }

    @Transactional
    public NotificationPreferences updatePreferences(String email, PreferencesRequest request) {
        NotificationPreferences prefs = getPreferences(email);
        if (request.getEmailReminders() != null) prefs.setEmailReminders(request.getEmailReminders());
        if (request.getStudyReminders() != null) prefs.setStudyReminders(request.getStudyReminders());
        if (request.getDailyReminderTime() != null) prefs.setDailyReminderTime(request.getDailyReminderTime());
        if (request.getTimezone() != null) prefs.setTimezone(request.getTimezone());
        return prefsRepository.save(prefs);
    }
}
