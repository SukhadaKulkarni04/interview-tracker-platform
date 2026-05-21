package com.interviewtracker.notification.repository;

import com.interviewtracker.notification.entity.Streak;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StreakRepository extends JpaRepository<Streak, Long> {
    Optional<Streak> findByUserIdAndStreakType(Long userId, String streakType);
    List<Streak> findByUserId(Long userId);
}
