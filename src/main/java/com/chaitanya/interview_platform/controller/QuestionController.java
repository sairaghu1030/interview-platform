package com.chaitanya.interview_platform.controller;

import com.chaitanya.interview_platform.ai.AIService;
import com.chaitanya.interview_platform.entity.Question;
import com.chaitanya.interview_platform.service.QuestionService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/questions")
public class QuestionController {

    private final QuestionService questionService;
    private final AIService aiService;

    public QuestionController(
            QuestionService questionService,
            AIService aiService) {

        this.questionService = questionService;
        this.aiService = aiService;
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

    @GetMapping("/{id}")
    public Question getQuestionById(
            @PathVariable Long id) {

        return questionService.getQuestionById(id);
    }

    @PutMapping("/{id}")
    public Question updateQuestion(
            @PathVariable Long id,
            @RequestBody Question question) {

        return questionService.updateQuestion(
                id,
                question
        );
    }

    @DeleteMapping("/{id}")
    public String deleteQuestion(
            @PathVariable Long id) {

        questionService.deleteQuestion(id);

        return "Question deleted successfully";
    }

    @PostMapping("/generate")
    public String generateQuestions(
            @RequestBody Map<String, String> request
    ) {

        String skill =
                request.get("skill");

        return aiService
                .generateAndReturnQuestions(
                        skill
                );
    }

    @PostMapping("/generate-from-resume")
    public String generateFromResume(
            @RequestBody String resumeAnalysis
    ) {

        return aiService.generateResumeBasedQuestions(
                resumeAnalysis
        );
    }

    @GetMapping("/interview/{interviewId}")
    public List<Question> getQuestionsByInterview(
            @PathVariable Long interviewId
    ) {
        return questionService
                .getQuestionsByInterview(
                        interviewId
                );
    }
}