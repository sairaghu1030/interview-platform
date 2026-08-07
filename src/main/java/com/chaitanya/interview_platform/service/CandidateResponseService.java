package com.chaitanya.interview_platform.service;

import com.chaitanya.interview_platform.ai.AIService;
import com.chaitanya.interview_platform.entity.CandidateResponse;
import com.chaitanya.interview_platform.entity.InterviewSession;
import com.chaitanya.interview_platform.entity.Question;
import com.chaitanya.interview_platform.repository.CandidateResponseRepository;
import com.chaitanya.interview_platform.repository.InterviewSessionRepository;
import com.chaitanya.interview_platform.repository.QuestionRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CandidateResponseService {

    private final CandidateResponseRepository repository;
    private final QuestionRepository questionRepository;
    private final InterviewSessionRepository interviewSessionRepository;
    private final AIService aiService;

    public CandidateResponseService(
            CandidateResponseRepository repository,
            QuestionRepository questionRepository,
            InterviewSessionRepository interviewSessionRepository,
            AIService aiService
    ) {
        this.repository = repository;
        this.questionRepository = questionRepository;
        this.interviewSessionRepository = interviewSessionRepository;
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

        if (response.getInterviewSession() == null) {
            throw new RuntimeException(
                    "Interview Session is missing"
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

        Long sessionId =
                response.getInterviewSession().getId();

        InterviewSession session =
                interviewSessionRepository.findById(sessionId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Interview Session not found with ID: "
                                                + sessionId
                                )
                        );

        String prompt =
                """
                You are a strict technical interviewer.

                Question:
                %s

                Expected Answer:
                %s

                Candidate Answer:
                %s

                Evaluate the candidate answer.

                IMPORTANT:

                Return EXACTLY in this format:

                Score: X

                Feedback: Y

                Rules:
                - Score must be an integer from 0 to 10 ONLY.
                - 0 = Completely wrong answer.
                - 1-3 = Poor answer.
                - 4-6 = Average answer.
                - 7-8 = Good answer.
                - 9-10 = Excellent answer.
                - Never return a score above 10.
                - Never return a score below 0.
                - Always include Score.
                - Always include Feedback.
                - Do not return anything else.
                """
                        .formatted(
                                question.getQuestionText(),
                                question.getExpectedAnswer(),
                                response.getAnswer()
                        );

        String aiResponse =
                aiService.askGemini(prompt);

        int score = 0;
        String feedback = "";

        try {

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

            if (score < 0) {
                score = 0;
            }

            if (score > 10) {
                score = 10;
            }

            java.util.regex.Pattern feedbackPattern =
                    java.util.regex.Pattern.compile(
                            "Feedback:\\s*(.*)",
                            java.util.regex.Pattern.DOTALL
                    );

            java.util.regex.Matcher feedbackMatcher =
                    feedbackPattern.matcher(aiResponse);

            if (feedbackMatcher.find()) {
                feedback =
                        feedbackMatcher.group(1)
                                .trim();
            }

        } catch (Exception e) {

            score = 0;
            feedback = aiResponse;
        }

        response.setQuestion(question);
        response.setInterviewSession(session);
        response.setScore(score);
        response.setFeedback(feedback);

        if (response.getInterviewTitle() == null ||
                response.getInterviewTitle().isBlank()) {

            response.setInterviewTitle(
                    "Java Backend Interview"
            );
        }

        return repository.save(response);
    }

    public List<CandidateResponse> getAllResponses() {
        return repository.findAll();
    }

    public CandidateResponse getResponseById(
            Long id
    ) {
        return repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Response not found"
                        )
                );
    }

    public List<CandidateResponse> getResponsesBySession(
            Long sessionId
    ) {

        InterviewSession session =
                interviewSessionRepository.findById(sessionId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Interview Session not found"
                                )
                        );

        return repository.findByInterviewSession(
                session
        );
    }

    public void deleteResponse(
            Long id
    ) {
        repository.deleteById(id);
    }
}