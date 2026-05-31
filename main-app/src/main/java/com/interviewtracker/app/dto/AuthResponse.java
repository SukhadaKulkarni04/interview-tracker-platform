package com.interviewtracker.app.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class AuthResponse {
    private Long id;
    private String token;
    private String email;
    private String name;
    private Boolean isPremium;
}
