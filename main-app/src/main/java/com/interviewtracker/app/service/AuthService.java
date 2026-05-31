package com.interviewtracker.app.service;

import com.interviewtracker.app.dto.AuthResponse;
import com.interviewtracker.app.dto.LoginRequest;
import com.interviewtracker.app.dto.RegisterRequest;
import com.interviewtracker.app.entity.NotificationPreferences;
import com.interviewtracker.app.entity.User;
import com.interviewtracker.app.repository.NotificationPreferencesRepository;
import com.interviewtracker.app.repository.UserRepository;
import com.interviewtracker.app.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final NotificationPreferencesRepository prefsRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already in use");
        }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPasswordHash(passwordEncoder.encode(request.getPassword()));
        user.setIsPremium(false);
        userRepository.save(user);

        // Auto-create notification preferences with defaults
        NotificationPreferences prefs = new NotificationPreferences();
        prefs.setUser(user);
        prefsRepository.save(prefs);

        String token = jwtUtil.generateToken(user.getEmail());
        return new AuthResponse(user.getId(), token, user.getEmail(), user.getName(), user.getIsPremium());
    }

    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            throw new RuntimeException("Invalid email or password");
        }

        String token = jwtUtil.generateToken(user.getEmail());
        return new AuthResponse(user.getId(), token, user.getEmail(), user.getName(), user.getIsPremium());
    }

    public User getCurrentUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
}
