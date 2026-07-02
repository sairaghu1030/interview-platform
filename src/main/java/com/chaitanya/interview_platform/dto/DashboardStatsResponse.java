package com.chaitanya.interview_platform.dto;

public class DashboardStatsResponse {

    private long totalCandidates;
    private long totalQuestions;
    private long totalInterviews;
    private double averageScore;

    private Integer topScore;
    private Integer lowestScore;
    private Long excellentCandidates;

    public DashboardStatsResponse(
            long totalCandidates,
            long totalQuestions,
            long totalInterviews,
            double averageScore,
            Integer topScore,
            Integer lowestScore,
            Long excellentCandidates
    ) {
        this.totalCandidates = totalCandidates;
        this.totalQuestions = totalQuestions;
        this.totalInterviews = totalInterviews;
        this.averageScore = averageScore;
        this.topScore = topScore;
        this.lowestScore = lowestScore;
        this.excellentCandidates = excellentCandidates;
    }

    public long getTotalCandidates() {
        return totalCandidates;
    }

    public void setTotalCandidates(long totalCandidates) {
        this.totalCandidates = totalCandidates;
    }

    public long getTotalQuestions() {
        return totalQuestions;
    }

    public void setTotalQuestions(long totalQuestions) {
        this.totalQuestions = totalQuestions;
    }

    public long getTotalInterviews() {
        return totalInterviews;
    }

    public void setTotalInterviews(long totalInterviews) {
        this.totalInterviews = totalInterviews;
    }

    public double getAverageScore() {
        return averageScore;
    }

    public void setAverageScore(double averageScore) {
        this.averageScore = averageScore;
    }

    public Integer getTopScore() {
        return topScore;
    }

    public void setTopScore(Integer topScore) {
        this.topScore = topScore;
    }

    public Integer getLowestScore() {
        return lowestScore;
    }

    public void setLowestScore(Integer lowestScore) {
        this.lowestScore = lowestScore;
    }

    public Long getExcellentCandidates() {
        return excellentCandidates;
    }

    public void setExcellentCandidates(Long excellentCandidates) {
        this.excellentCandidates = excellentCandidates;
    }
}