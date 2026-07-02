package com.chaitanya.interview_platform.dto;

public class GenerateAndSaveRequest {

    private String skill;

    private Long interviewId;

    public String getSkill() {
        return skill;
    }

    public void setSkill(String skill) {
        this.skill = skill;
    }

    public Long getInterviewId() {
        return interviewId;
    }

    public void setInterviewId(Long interviewId) {
        this.interviewId = interviewId;
    }
}