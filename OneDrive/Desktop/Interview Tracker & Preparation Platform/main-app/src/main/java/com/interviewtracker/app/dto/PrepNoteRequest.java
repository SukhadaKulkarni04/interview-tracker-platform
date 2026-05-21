package com.interviewtracker.app.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class PrepNoteRequest {

    @NotBlank(message = "Topic is required")
    private String topic;

    @NotBlank(message = "Content is required")
    private String content;
}
