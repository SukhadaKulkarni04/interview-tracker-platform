package com.interviewtracker.app.controller;

import com.interviewtracker.app.dto.PrepNoteRequest;
import com.interviewtracker.app.entity.PrepNote;
import com.interviewtracker.app.service.PrepNoteService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notes")
@RequiredArgsConstructor
public class PrepNoteController {

    private final PrepNoteService noteService;

    @PostMapping
    public ResponseEntity<PrepNote> create(@AuthenticationPrincipal UserDetails userDetails,
                                            @Valid @RequestBody PrepNoteRequest request) {
        return ResponseEntity.ok(noteService.createNote(userDetails.getUsername(), request));
    }

    @GetMapping
    public ResponseEntity<List<PrepNote>> getAll(@AuthenticationPrincipal UserDetails userDetails,
                                                  @RequestParam(required = false) String topic) {
        return ResponseEntity.ok(noteService.getNotes(userDetails.getUsername(), topic));
    }

    @PutMapping("/{id}")
    public ResponseEntity<PrepNote> update(@AuthenticationPrincipal UserDetails userDetails,
                                            @PathVariable Long id,
                                            @RequestBody PrepNoteRequest request) {
        return ResponseEntity.ok(noteService.updateNote(userDetails.getUsername(), id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@AuthenticationPrincipal UserDetails userDetails,
                                        @PathVariable Long id) {
        noteService.deleteNote(userDetails.getUsername(), id);
        return ResponseEntity.noContent().build();
    }
}
