package com.interviewtracker.app.repository;

import com.interviewtracker.app.entity.Interview;
import com.interviewtracker.app.entity.Interview.Status;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface InterviewRepository extends JpaRepository<Interview, Long> {
    List<Interview> findByUserId(Long userId);
    List<Interview> findByUserIdAndStatus(Long userId, Status status);
    List<Interview> findByUserIdAndCompanyNameContainingIgnoreCase(Long userId, String companyName);
    // Used by scheduled job to find applications not updated in 7+ days
    List<Interview> findByUpdatedAtBeforeAndStatusNot(LocalDateTime cutoff, Status status);
}
