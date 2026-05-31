package com.interviewtracker.app.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "dsa_problems")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class DsaProblem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(nullable = false, length = 100)
    private String topic;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Difficulty difficulty;

    @Column(name = "leetcode_url", length = 500)
    private String leetcodeUrl;

    public enum Difficulty {
        EASY, MEDIUM, HARD
    }
}
