package com.interviewtracker.app.dto;

import com.interviewtracker.app.entity.InterviewRound.Outcome;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class InterviewRoundRequest {
    private String roundType;
    private LocalDateTime scheduledAt;
    private Outcome outcome;
    private String feedback;
}
