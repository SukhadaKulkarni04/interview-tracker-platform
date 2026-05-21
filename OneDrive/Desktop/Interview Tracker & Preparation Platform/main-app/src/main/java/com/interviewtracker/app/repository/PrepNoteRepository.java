package com.interviewtracker.app.repository;

import com.interviewtracker.app.entity.PrepNote;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PrepNoteRepository extends JpaRepository<PrepNote, Long> {
    List<PrepNote> findByUserId(Long userId);
    List<PrepNote> findByUserIdAndTopicContainingIgnoreCase(Long userId, String topic);
}
