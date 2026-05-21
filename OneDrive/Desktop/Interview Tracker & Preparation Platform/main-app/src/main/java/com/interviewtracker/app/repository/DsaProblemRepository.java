package com.interviewtracker.app.repository;

import com.interviewtracker.app.entity.DsaProblem;
import com.interviewtracker.app.entity.DsaProblem.Difficulty;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DsaProblemRepository extends JpaRepository<DsaProblem, Long> {
    List<DsaProblem> findByTopic(String topic);
    List<DsaProblem> findByDifficulty(Difficulty difficulty);
    List<DsaProblem> findByTopicAndDifficulty(String topic, Difficulty difficulty);
}
