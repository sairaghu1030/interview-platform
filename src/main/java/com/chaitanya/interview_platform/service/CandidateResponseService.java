package com.chaitanya.interview_platform.service;

import com.chaitanya.interview_platform.ai.AIService;
import com.chaitanya.interview_platform.entity.CandidateResponse;
import com.chaitanya.interview_platform.entity.Question;
import com.chaitanya.interview_platform.repository.CandidateResponseRepository;
import com.chaitanya.interview_platform.repository.QuestionRepository;
import org.springframework.stereotype.Service;

@Service
public class CandidateResponseService {

    private final CandidateResponseRepository repository;
    private final QuestionRepository questionRepository;
    private final AIService aiService;

    public CandidateResponseService(
            CandidateResponseRepository repository,
            QuestionRepository questionRepository,
            AIService aiService
    ) {
        this.repository = repository;
        this.questionRepository = questionRepository;
        this.aiService = aiService;
    }

    public CandidateResponse saveResponse(
            CandidateResponse response
    ) {

        if (response == null) {
            throw new RuntimeException(
                    "Request body is missing"
            );
        }

        if (response.getQuestion() == null) {
            throw new RuntimeException(
                    "Question is missing in request body"
            );
        }

        Long questionId =
                response.getQuestion().getId();

        Question question =
                questionRepository.findById(questionId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Question not found with ID: "
                                                + questionId
                                )
                        );

        String prompt =
                """
                You are a technical interviewer.
    
                Question:
                %s
    
                Expected Answer:
                %s
    
                Candidate Answer:
                %s
    
                Evaluate the answer.
    
                Return ONLY in this format:
    
                Score: 8
    
                Feedback: Good understanding of the concept.
                """
                        .formatted(
                                question.getQuestionText(),
                                question.getExpectedAnswer(),
                                response.getAnswer()
                        );

        String aiResponse =
                aiService.askGemini(prompt);

        System.out.println("========== AI RESPONSE ==========");
        System.out.println(aiResponse);
        System.out.println("=================================");

        int score = 0;
        String feedback = "";

        try {

            if (aiResponse.contains("Score:")) {

                java.util.regex.Pattern scorePattern =
                        java.util.regex.Pattern.compile(
                                "Score:\\s*(\\d+)"
                        );

                java.util.regex.Matcher scoreMatcher =
                        scorePattern.matcher(aiResponse);

                if (scoreMatcher.find()) {

                    score =
                            Integer.parseInt(
                                    scoreMatcher.group(1)
                            );
                }

                java.util.regex.Pattern feedbackPattern =
                        java.util.regex.Pattern.compile(
                                "Feedback:\\s*([^\\\"]+)"
                        );

                java.util.regex.Matcher feedbackMatcher =
                        feedbackPattern.matcher(aiResponse);

                if (feedbackMatcher.find()) {

                    feedback =
                            feedbackMatcher.group(1)
                                    .trim();
                }
            }

            System.out.println(
                    "FINAL SCORE = " + score
            );

            System.out.println(
                    "FINAL FEEDBACK = " + feedback
            );

        } catch (Exception e) {

            e.printStackTrace();

            score = 0;
            feedback = aiResponse;
        }

        response.setQuestion(question);
        response.setScore(score);
        response.setFeedback(feedback);

        return repository.save(response);
    }
}