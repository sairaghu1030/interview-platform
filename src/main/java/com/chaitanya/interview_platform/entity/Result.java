package com.chaitanya.interview_platform.entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "results")
public class Result {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String candidateName;

    private String interviewTitle;

    private int totalScore;

    private String status;

    private String recommendation;

    private String skillLevel;

    private LocalDateTime completedAt;

    @Column(columnDefinition = "TEXT")
    private String report;

    public Result() {
    }

    public Result(
            Long id,
            String candidateName,
            String interviewTitle,
            int totalScore,
            String status,
            String recommendation,
            String skillLevel,
            LocalDateTime completedAt,
            String report
    ) {
        this.id = id;
        this.candidateName = candidateName;
        this.interviewTitle = interviewTitle;
        this.totalScore = totalScore;
        this.status = status;
        this.recommendation = recommendation;
        this.skillLevel = skillLevel;
        this.completedAt = completedAt;
        this.report = report;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCandidateName() {
        return candidateName;
    }

    public void setCandidateName(String candidateName) {
        this.candidateName = candidateName;
    }

    public String getInterviewTitle() {
        return interviewTitle;
    }

    public void setInterviewTitle(String interviewTitle) {
        this.interviewTitle = interviewTitle;
    }

    public int getTotalScore() {
        return totalScore;
    }

    public void setTotalScore(int totalScore) {
        this.totalScore = totalScore;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getRecommendation() {
        return recommendation;
    }

    public void setRecommendation(String recommendation) {
        this.recommendation = recommendation;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public LocalDateTime getCompletedAt() {
        return completedAt;
    }

    public void setCompletedAt(LocalDateTime completedAt) {
        this.completedAt = completedAt;
    }

    public String getReport() {
        return report;
    }

    public void setReport(String report) {
        this.report = report;
    }
}