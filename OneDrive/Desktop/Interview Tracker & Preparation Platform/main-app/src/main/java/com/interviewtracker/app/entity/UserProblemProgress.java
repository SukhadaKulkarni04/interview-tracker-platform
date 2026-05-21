package com.interviewtracker.app.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "user_problem_progress",
       uniqueConstraints = @UniqueConstraint(columnNames = {"user_id", "problem_id"}))
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserProblemProgress {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "problem_id", nullable = false)
    private DsaProblem problem;

    @Column(name = "is_solved")
    private Boolean isSolved = false;

    @Column(name = "revision_count")
    private Integer revisionCount = 0;

    @Column(columnDefinition = "TEXT")
    private String notes;

    @Column(name = "last_attempted")
    private LocalDateTime lastAttempted;
}
