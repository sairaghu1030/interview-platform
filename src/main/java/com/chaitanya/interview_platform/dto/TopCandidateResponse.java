package com.chaitanya.interview_platform.dto;

public class TopCandidateResponse {

    private String candidateName;
    private Integer score;

    public TopCandidateResponse() {
    }

    public TopCandidateResponse(
            String candidateName,
            Integer score
    ) {
        this.candidateName = candidateName;
        this.score = score;
    }

    public String getCandidateName() {
        return candidateName;
    }

    public void setCandidateName(String candidateName) {
        this.candidateName = candidateName;
    }

    public Integer getScore() {
        return score;
    }

    public void setScore(Integer score) {
        this.score = score;
    }
}