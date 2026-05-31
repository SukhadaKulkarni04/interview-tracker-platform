package com.interviewtracker.app.repository;

import com.interviewtracker.app.entity.InterviewRound;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface InterviewRoundRepository extends JpaRepository<InterviewRound, Long> {
    List<InterviewRound> findByInterviewId(Long interviewId);
    // Used by scheduled job to find rounds scheduled for tomorrow
    List<InterviewRound> findByScheduledAtBetween(LocalDateTime start, LocalDateTime end);
}
