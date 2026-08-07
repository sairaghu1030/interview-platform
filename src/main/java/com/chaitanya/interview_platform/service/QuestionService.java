package com.chaitanya.interview_platform.service;

import com.chaitanya.interview_platform.ai.AIService;
import com.chaitanya.interview_platform.entity.Interview;
import com.chaitanya.interview_platform.entity.Question;
import com.chaitanya.interview_platform.repository.QuestionRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class QuestionService {

    private final QuestionRepository questionRepository;
    private final AIService aiService;

    public QuestionService(
            QuestionRepository questionRepository,
            AIService aiService
    ) {
        this.questionRepository = questionRepository;
        this.aiService = aiService;
    }

    public Question createQuestion(
            Question question
    ) {
        return questionRepository.save(question);
    }

    public List<Question> getAllQuestions() {
        return questionRepository.findAll();
    }

    public Question getQuestionById(
            Long id
    ) {
        return questionRepository
                .findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Question not found"
                        ));
    }

    public Question updateQuestion(
            Long id,
            Question updatedQuestion
    ) {

        Question existingQuestion =
                questionRepository
                        .findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Question not found"
                                ));

        existingQuestion.setQuestionText(
                updatedQuestion.getQuestionText()
        );

        existingQuestion.setExpectedAnswer(
                updatedQuestion.getExpectedAnswer()
        );

        existingQuestion.setMarks(
                updatedQuestion.getMarks()
        );

        existingQuestion.setCategory(
                updatedQuestion.getCategory()
        );

        existingQuestion.setDifficulty(
                updatedQuestion.getDifficulty()
        );

        return questionRepository.save(
                existingQuestion
        );
    }

    public void deleteQuestion(
            Long id
    ) {
        questionRepository.deleteById(id);
    }

    // ==========================================
    // Get Questions By Interview
    // ==========================================

    public List<Question> getQuestionsByInterview(
            Long interviewId
    ) {
        return questionRepository.findByInterviewId(
                interviewId
        );
    }

    // ==========================================
    // AI Resume-Based Question Generation
    // ==========================================

    public List<Question> generateQuestionsFromResume(
            String resumeAnalysis,
            Interview interview
    ) {

        String generatedContent =
                aiService.generateResumeBasedQuestions(
                        resumeAnalysis
                );

        System.out.println(
                "========== GEMINI QUESTIONS =========="
        );

        System.out.println(
                generatedContent
        );

        System.out.println(
                "======================================"
        );

        List<Question> savedQuestions =
                new ArrayList<>();

        // Handles:
        // 1. Question
        // 2. Question
        // even if Gemini returns everything in one paragraph
        String[] questions =
                generatedContent.split("(?=\\d+\\.)");

        for (String questionText : questions) {

            questionText =
                    questionText.trim();

            if (
                    questionText.isEmpty()
            ) {
                continue;
            }

            questionText =
                    questionText.replaceFirst(
                            "^\\d+\\.\\s*",
                            ""
                    );

            if (
                    questionText.length() < 10
            ) {
                continue;
            }

            Question question =
                    new Question();

            question.setQuestionText(
                    questionText
            );

            question.setExpectedAnswer(
                    "To be evaluated by AI"
            );

            question.setMarks(
                    10
            );

            question.setCategory(
                    "Resume Based"
            );

            question.setDifficulty(
                    "Medium"
            );

            question.setInterview(
                    interview
            );

            Question savedQuestion =
                    questionRepository.save(
                            question
                    );

            savedQuestions.add(
                    savedQuestion
            );

            System.out.println(
                    "Saved Question: "
                            + questionText
            );
        }

        System.out.println(
                "TOTAL QUESTIONS SAVED = "
                        + savedQuestions.size()
        );

        return savedQuestions;
    }
}