package com.interviewtracker.app.repository;

import com.interviewtracker.app.entity.DsaProblem;
import com.interviewtracker.app.entity.DsaProblem.Difficulty;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DsaProblemRepository extends JpaRepository<DsaProblem, Long> {
    List<DsaProblem> findByTopic(String topic);
    List<DsaProblem> findByDifficulty(Difficulty difficulty);
    List<DsaProblem> findByTopicAndDifficulty(String topic, Difficulty difficulty);

    // Total problem count per topic — used to build full progress summary
    @Query("SELECT p.topic, COUNT(p) FROM DsaProblem p GROUP BY p.topic")
    List<Object[]> countByTopic();
}
