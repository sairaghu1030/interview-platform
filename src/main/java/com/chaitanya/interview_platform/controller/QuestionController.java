package com.chaitanya.interview_platform.controller;

import com.chaitanya.interview_platform.entity.Question;
import com.chaitanya.interview_platform.service.QuestionService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/questions")
public class QuestionController {

    private final QuestionService questionService;

    public QuestionController(
            QuestionService questionService) {

        this.questionService = questionService;
    }

    @PostMapping
    public Question createQuestion(
            @RequestBody Question question) {

        return questionService.createQuestion(question);
    }

    @GetMapping
    public List<Question> getAllQuestions() {

        return questionService.getAllQuestions();
    }
}