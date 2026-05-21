package com.interviewtracker.notification.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDate;

@Entity
@Table(name = "streaks",
       uniqueConstraints = @UniqueConstraint(columnNames = {"user_id", "streak_type"}))
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Streak {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "streak_type", nullable = false, length = 50)
    private String streakType; // "DSA" or "APPLICATION"

    @Column(name = "current_count")
    private Integer currentCount = 0;

    @Column(name = "longest_count")
    private Integer longestCount = 0;

    @Column(name = "last_activity_date")
    private LocalDate lastActivityDate;
}
