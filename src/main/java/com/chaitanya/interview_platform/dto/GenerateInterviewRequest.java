package com.chaitanya.interview_platform.dto;

public class GenerateInterviewRequest {

    private String role;

    private String technology;

    private String level;

    private Integer count;

    public String getRole() {
        return role;
    }

    public void setRole(
            String role
    ) {
        this.role = role;
    }

    public String getTechnology() {
        return technology;
    }

    public void setTechnology(
            String technology
    ) {
        this.technology = technology;
    }

    public String getLevel() {
        return level;
    }

    public void setLevel(
            String level
    ) {
        this.level = level;
    }

    public Integer getCount() {
        return count;
    }

    public void setCount(
            Integer count
    ) {
        this.count = count;
    }
}