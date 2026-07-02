package com.chaitanya.interview_platform.dto;

public class TopCandidateResponse {

    private String candidateName;
    private Integer score;

    public TopCandidateResponse(String candidateName, Integer score) {
        this.candidateName = candidateName;
        this.score = score;
    }

    public String getCandidateName() {
        return candidateName;
    }

    public Integer getScore() {
        return score;
    }
}