package com.interviewtracker.app.dto;

import lombok.Data;

@Data
public class ProgressRequest {
    private Boolean isSolved;
    private String notes;
    private Integer revisionCount;
}
