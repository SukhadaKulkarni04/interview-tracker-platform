package com.interviewtracker.app.service;

import com.interviewtracker.app.dto.PrepNoteRequest;
import com.interviewtracker.app.entity.PrepNote;
import com.interviewtracker.app.entity.User;
import com.interviewtracker.app.repository.PrepNoteRepository;
import com.interviewtracker.app.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PrepNoteService {

    private final PrepNoteRepository noteRepository;
    private final UserRepository userRepository;

    private User getUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @Transactional
    public PrepNote createNote(String email, PrepNoteRequest request) {
        User user = getUser(email);
        PrepNote note = new PrepNote();
        note.setUser(user);
        note.setTopic(request.getTopic());
        note.setContent(request.getContent());
        return noteRepository.save(note);
    }

    public List<PrepNote> getNotes(String email, String topic) {
        User user = getUser(email);
        if (topic != null && !topic.isBlank()) {
            return noteRepository.findByUserIdAndTopicContainingIgnoreCase(user.getId(), topic);
        }
        return noteRepository.findByUserId(user.getId());
    }

    @Transactional
    public PrepNote updateNote(String email, Long id, PrepNoteRequest request) {
        PrepNote note = getNote(email, id);
        if (request.getTopic() != null) note.setTopic(request.getTopic());
        if (request.getContent() != null) note.setContent(request.getContent());
        return noteRepository.save(note);
    }

    @Transactional
    public void deleteNote(String email, Long id) {
        PrepNote note = getNote(email, id);
        noteRepository.delete(note);
    }

    private PrepNote getNote(String email, Long id) {
        User user = getUser(email);
        PrepNote note = noteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Note not found"));
        if (!note.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Access denied");
        }
        return note;
    }
}
