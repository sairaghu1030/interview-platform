package com.chaitanya.interview_platform.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;

@Entity
@Table(name = "questions")
public class Question {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(columnDefinition = "TEXT")
    private String questionText;

    @Column(columnDefinition = "TEXT")
    private String expectedAnswer;

    private int marks;

    private String category;

    private String difficulty;

    @JsonBackReference
    @ManyToOne
    @JoinColumn(name = "interview_id")
    private Interview interview;

    public Question() {
    }

    public Question(
            Long id,
            String questionText,
            String expectedAnswer,
            int marks,
            String category,
            String difficulty,
            Interview interview
    ) {
        this.id = id;
        this.questionText = questionText;
        this.expectedAnswer = expectedAnswer;
        this.marks = marks;
        this.category = category;
        this.difficulty = difficulty;
        this.interview = interview;
    }

    public Long getId() {
        return id;
    }

    public void setId(
            Long id
    ) {
        this.id = id;
    }

    public String getQuestionText() {
        return questionText;
    }

    public void setQuestionText(
            String questionText
    ) {
        this.questionText = questionText;
    }

    public String getExpectedAnswer() {
        return expectedAnswer;
    }

    public void setExpectedAnswer(
            String expectedAnswer
    ) {
        this.expectedAnswer = expectedAnswer;
    }

    public int getMarks() {
        return marks;
    }

    public void setMarks(
            int marks
    ) {
        this.marks = marks;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(
            String category
    ) {
        this.category = category;
    }

    public String getDifficulty() {
        return difficulty;
    }

    public void setDifficulty(
            String difficulty
    ) {
        this.difficulty = difficulty;
    }

    public Interview getInterview() {
        return interview;
    }

    public void setInterview(
            Interview interview
    ) {
        this.interview = interview;
    }
}