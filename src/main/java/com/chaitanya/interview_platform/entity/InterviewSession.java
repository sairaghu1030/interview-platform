package com.chaitanya.interview_platform.entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "interview_sessions")
public class InterviewSession {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String candidateName;

    private String email;

    private String interviewTitle;

    private Integer totalScore;

    private String status;

    @Column(length = 10000)
    private String finalReport;

    private LocalDateTime startedAt;

    private LocalDateTime completedAt;

    // ==========================================
    // Interview Mapping
    // ==========================================

    private Long interviewId;

    // ==========================================
    // Resume Analysis Fields
    // ==========================================

    @Column(length = 20000)
    private String resumeText;

    @Column(length = 10000)
    private String resumeAnalysis;

    @Column(length = 3000)
    private String extractedSkills;

    @Column(length = 3000)
    private String extractedProjects;

    public InterviewSession() {
    }

    // ==========================================
    // Existing Fields
    // ==========================================

    public Long getId() {
        return id;
    }

    public String getCandidateName() {
        return candidateName;
    }

    public void setCandidateName(
            String candidateName
    ) {
        this.candidateName = candidateName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(
            String email
    ) {
        this.email = email;
    }

    public String getInterviewTitle() {
        return interviewTitle;
    }

    public void setInterviewTitle(
            String interviewTitle
    ) {
        this.interviewTitle = interviewTitle;
    }

    public Integer getTotalScore() {
        return totalScore;
    }

    public void setTotalScore(
            Integer totalScore
    ) {
        this.totalScore = totalScore;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(
            String status
    ) {
        this.status = status;
    }

    public String getFinalReport() {
        return finalReport;
    }

    public void setFinalReport(
            String finalReport
    ) {
        this.finalReport = finalReport;
    }

    public LocalDateTime getStartedAt() {
        return startedAt;
    }

    public void setStartedAt(
            LocalDateTime startedAt
    ) {
        this.startedAt = startedAt;
    }

    public LocalDateTime getCompletedAt() {
        return completedAt;
    }

    public void setCompletedAt(
            LocalDateTime completedAt
    ) {
        this.completedAt = completedAt;
    }

    // ==========================================
    // Interview ID
    // ==========================================

    public Long getInterviewId() {
        return interviewId;
    }

    public void setInterviewId(
            Long interviewId
    ) {
        this.interviewId = interviewId;
    }

    // ==========================================
    // Resume Fields
    // ==========================================

    public String getResumeText() {
        return resumeText;
    }

    public void setResumeText(
            String resumeText
    ) {
        this.resumeText = resumeText;
    }

    public String getResumeAnalysis() {
        return resumeAnalysis;
    }

    public void setResumeAnalysis(
            String resumeAnalysis
    ) {
        this.resumeAnalysis = resumeAnalysis;
    }

    public String getExtractedSkills() {
        return extractedSkills;
    }

    public void setExtractedSkills(
            String extractedSkills
    ) {
        this.extractedSkills = extractedSkills;
    }

    public String getExtractedProjects() {
        return extractedProjects;
    }

    public void setExtractedProjects(
            String extractedProjects
    ) {
        this.extractedProjects = extractedProjects;
    }
}