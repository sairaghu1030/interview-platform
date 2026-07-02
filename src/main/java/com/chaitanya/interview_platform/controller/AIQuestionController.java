package com.chaitanya.interview_platform.controller;

import com.chaitanya.interview_platform.ai.AIService;
import com.chaitanya.interview_platform.dto.GenerateAndSaveRequest;
import com.chaitanya.interview_platform.dto.QuestionGenerationRequest;
import com.chaitanya.interview_platform.entity.Interview;
import com.chaitanya.interview_platform.entity.Question;
import com.chaitanya.interview_platform.repository.InterviewRepository;
import com.chaitanya.interview_platform.repository.QuestionRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
public class AIQuestionController {

    private final AIService aiService;
    private final QuestionRepository questionRepository;
    private final InterviewRepository interviewRepository;

    public AIQuestionController(
            AIService aiService,
            QuestionRepository questionRepository,
            InterviewRepository interviewRepository
    ) {
        this.aiService = aiService;
        this.questionRepository = questionRepository;
        this.interviewRepository = interviewRepository;
    }

    @PostMapping("/generate-questions")
    public String generateQuestions(
            @RequestBody QuestionGenerationRequest request
    ) {
        return aiService.generateQuestions(
                request.getSkill()
        );
    }

    @PostMapping("/generate-and-save")
    public String generateAndSave(
            @RequestBody GenerateAndSaveRequest request
    ) {

        String generatedText =
                aiService.generateQuestions(
                        request.getSkill()
                );

        Interview interview =
                interviewRepository.findById(
                        request.getInterviewId()
                ).orElseThrow();

        String[] lines =
                generatedText.split("\\n");

        int savedCount = 0;

        for (String line : lines) {

            line = line.trim();

            if (line.isEmpty()) {
                continue;
            }

            line = line.replaceFirst(
                    "^\\d+\\.\\s*",
                    ""
            );

            Question question =
                    new Question();

            question.setQuestionText(line);

            question.setExpectedAnswer(
                    "To be answered later"
            );

            question.setMarks(10);

            question.setInterview(interview);

            questionRepository.save(question);

            savedCount++;
        }

        return savedCount +
                " questions generated and saved successfully";
    }
}