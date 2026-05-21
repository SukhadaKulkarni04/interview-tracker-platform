package com.interviewtracker.app.repository;

import com.interviewtracker.app.entity.UserProblemProgress;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserProblemProgressRepository extends JpaRepository<UserProblemProgress, Long> {
    Optional<UserProblemProgress> findByUserIdAndProblemId(Long userId, Long problemId);
    List<UserProblemProgress> findByUserId(Long userId);
    List<UserProblemProgress> findByUserIdAndIsSolved(Long userId, Boolean isSolved);

    // Count how many problems a user solved per topic — used for the progress summary
    @Query("SELECT p.topic, COUNT(upp) FROM UserProblemProgress upp " +
           "JOIN upp.problem p WHERE upp.user.id = :userId AND upp.isSolved = true " +
           "GROUP BY p.topic")
    List<Object[]> countSolvedByTopic(@Param("userId") Long userId);

    // Count problems solved in the last 7 days — used by scheduled weekly summary
    @Query("SELECT COUNT(upp) FROM UserProblemProgress upp " +
           "WHERE upp.user.id = :userId AND upp.isSolved = true " +
           "AND upp.lastAttempted >= :since")
    Long countSolvedSince(@Param("userId") Long userId, @Param("since") java.time.LocalDateTime since);
}
