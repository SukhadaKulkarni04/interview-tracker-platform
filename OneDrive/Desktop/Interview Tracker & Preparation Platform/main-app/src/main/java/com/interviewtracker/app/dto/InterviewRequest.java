package com.interviewtracker.app.dto;

import com.interviewtracker.app.entity.Interview.Status;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.time.LocalDate;

@Data
public class InterviewRequest {

    @NotBlank(message = "Company name is required")
    private String companyName;

    @NotBlank(message = "Role is required")
    private String role;

    private Status status;
    private LocalDate appliedDate;
    private String jobUrl;
    private String notes;
}
