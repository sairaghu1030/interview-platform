package com.chaitanya.interview_platform.service;

import com.chaitanya.interview_platform.entity.Interview;
import com.chaitanya.interview_platform.entity.InterviewSession;
import com.chaitanya.interview_platform.entity.Question;
import com.chaitanya.interview_platform.repository.InterviewRepository;
import com.chaitanya.interview_platform.repository.InterviewSessionRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class InterviewService {

    private final InterviewRepository interviewRepository;
    private final InterviewSessionRepository sessionRepository;
    private final QuestionService questionService;

    public InterviewService(
            InterviewRepository interviewRepository,
            InterviewSessionRepository sessionRepository,
            QuestionService questionService
    ) {
        this.interviewRepository = interviewRepository;
        this.sessionRepository = sessionRepository;
        this.questionService = questionService;
    }

    public Interview createInterview(
            Interview interview
    ) {
        return interviewRepository.save(
                interview
        );
    }

    public List<Interview> getAllInterviews() {
        return interviewRepository.findAll();
    }

    public Interview getInterviewById(
            Long id
    ) {
        return interviewRepository
                .findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Interview not found"
                        ));
    }

    public Interview updateInterview(
            Long id,
            Interview updatedInterview
    ) {

        Interview existingInterview =
                interviewRepository
                        .findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Interview not found"
                                ));

        existingInterview.setTitle(
                updatedInterview.getTitle()
        );

        existingInterview.setDescription(
                updatedInterview.getDescription()
        );

        existingInterview.setDurationMinutes(
                updatedInterview.getDurationMinutes()
        );

        return interviewRepository.save(
                existingInterview
        );
    }

    public void deleteInterview(
            Long id
    ) {
        interviewRepository.deleteById(id);
    }

    // ==========================================
    // Resume → AI Questions
    // ==========================================

    public List<Question> generateQuestionsFromSession(
            Long interviewId,
            Long sessionId
    ) {

        Interview interview =
                interviewRepository.findById(
                        interviewId
                ).orElseThrow(() ->
                        new RuntimeException(
                                "Interview not found"
                        ));

        InterviewSession session =
                sessionRepository.findById(
                        sessionId
                ).orElseThrow(() ->
                        new RuntimeException(
                                "Interview Session not found"
                        ));

        String resumeAnalysis =
                session.getResumeAnalysis();

        if (resumeAnalysis == null
                || resumeAnalysis.isBlank()) {

            throw new RuntimeException(
                    "Resume analysis not available for this session"
            );
        }

        return questionService
                .generateQuestionsFromResume(
                        resumeAnalysis,
                        interview
                );
    }
}