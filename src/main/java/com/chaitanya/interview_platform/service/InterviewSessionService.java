package com.chaitanya.interview_platform.service;

import com.chaitanya.interview_platform.ai.AIService;
import com.chaitanya.interview_platform.entity.CandidateResponse;
import com.chaitanya.interview_platform.entity.InterviewSession;
import com.chaitanya.interview_platform.entity.Result;
import com.chaitanya.interview_platform.repository.CandidateResponseRepository;
import com.chaitanya.interview_platform.repository.InterviewSessionRepository;
import com.chaitanya.interview_platform.repository.ResultRepository;
import com.itextpdf.text.Document;
import com.itextpdf.text.Font;
import com.itextpdf.text.FontFactory;
import com.itextpdf.text.Paragraph;
import com.itextpdf.text.pdf.PdfWriter;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class InterviewSessionService {

    private final InterviewSessionRepository repository;
    private final CandidateResponseRepository responseRepository;
    private final AIService aiService;
    private final ResultRepository resultRepository;

    public InterviewSessionService(
            InterviewSessionRepository repository,
            CandidateResponseRepository responseRepository,
            AIService aiService,
            ResultRepository resultRepository
    ) {
        this.repository = repository;
        this.responseRepository = responseRepository;
        this.aiService = aiService;
        this.resultRepository = resultRepository;
    }

    public InterviewSession startInterview(InterviewSession session) {

        session.setStartedAt(LocalDateTime.now());
        session.setStatus("IN_PROGRESS");
        session.setTotalScore(0);

        return repository.save(session);
    }

    public InterviewSession completeInterview(Long sessionId) {

        InterviewSession session = repository.findById(sessionId)
                .orElseThrow(() ->
                        new RuntimeException("Interview Session not found"));

        List<CandidateResponse> responses =
                responseRepository.findByInterviewSession(session);

        List<Integer> scores = responses.stream()
                .map(CandidateResponse::getScore)
                .filter(score -> score != null)
                .toList();

        int totalScore = 0;

        if (!scores.isEmpty()) {

            double averageScore =
                    scores.stream()
                            .mapToInt(Integer::intValue)
                            .average()
                            .orElse(0);

            totalScore =
                    (int) Math.round(
                            (averageScore / 10.0) * 100
                    );
        }

        String feedbackSummary = responses.stream()
                .map(CandidateResponse::getFeedback)
                .filter(feedback -> feedback != null)
                .reduce("", (a, b) -> a + "\n" + b);

        String finalReport =
                aiService.generateInterviewReport(
                        session.getCandidateName(),
                        totalScore,
                        feedbackSummary
                );

        session.setTotalScore(totalScore);
        session.setFinalReport(finalReport);
        session.setCompletedAt(LocalDateTime.now());
        session.setStatus("COMPLETED");

        InterviewSession completedSession =
                repository.save(session);

        Result result = new Result();

        result.setCandidateName(
                session.getCandidateName()
        );

        result.setInterviewTitle(
                session.getInterviewTitle()
        );

        result.setTotalScore(
                totalScore
        );

        result.setStatus(
                "COMPLETED"
        );

        result.setRecommendation(
                getRecommendation(totalScore)
        );

        result.setSkillLevel(
                getSkillLevel(totalScore)
        );

        result.setCompletedAt(
                LocalDateTime.now()
        );

        result.setReport(
                finalReport
        );

        resultRepository.save(result);

        return completedSession;
    }

    private String getRecommendation(int score) {

        if (score >= 85) {
            return "Strong Hire";
        }

        if (score >= 70) {
            return "Hire";
        }

        if (score >= 55) {
            return "Consider";
        }

        return "Reject";
    }

    public List<InterviewSession> getCandidateSessions(
            String email
    ) {
        return repository.findByEmail(email);
    }

    public InterviewSession getSessionById(
            Long id
    ) {
        return repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Interview Session not found"
                        ));
    }

    public InterviewSession saveResumeAnalysis(
            Long sessionId,
            String resumeText,
            String resumeAnalysis
    ) {

        InterviewSession session =
                repository.findById(sessionId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Interview Session not found"
                                ));

        session.setResumeText(resumeText);
        session.setResumeAnalysis(resumeAnalysis);

        session.setExtractedSkills(
                extractSection(
                        resumeAnalysis,
                        "Technical Skills:",
                        "Programming Languages:"
                )
        );

        session.setExtractedProjects(
                extractSection(
                        resumeAnalysis,
                        "Projects:",
                        "Experience Level:"
                )
        );

        return repository.save(session);
    }

    private String extractSection(
            String text,
            String startKeyword,
            String endKeyword
    ) {

        try {

            int start = text.indexOf(startKeyword);
            int end = text.indexOf(endKeyword);

            if (start == -1) {
                return "";
            }

            if (end == -1) {
                end = text.length();
            }

            return text.substring(
                    start + startKeyword.length(),
                    end
            ).trim();

        } catch (Exception e) {
            return "";
        }
    }

    public InterviewSession saveInterviewId(
            Long sessionId,
            Long interviewId
    ) {

        InterviewSession session =
                repository.findById(sessionId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Interview Session not found"
                                ));

        session.setInterviewId(interviewId);

        return repository.save(session);
    }
    private String getSkillLevel(int score) {

        if (score >= 90) {
            return "Expert";
        }

        if (score >= 75) {
            return "Advanced";
        }

        if (score >= 60) {
            return "Intermediate";
        }

        return "Beginner";
    }

    public byte[] generatePdfReport(Long sessionId) {

        try {

            InterviewSession session =
                    getSessionById(sessionId);

            ByteArrayOutputStream outputStream =
                    new ByteArrayOutputStream();

            Document document =
                    new Document();

            PdfWriter.getInstance(
                    document,
                    outputStream
            );

            document.open();

            Font titleFont =
                    FontFactory.getFont(
                            FontFactory.HELVETICA_BOLD,
                            20
                    );

            Font headingFont =
                    FontFactory.getFont(
                            FontFactory.HELVETICA_BOLD,
                            14
                    );

            document.add(
                    new Paragraph(
                            "AI Interview Assessment Report",
                            titleFont
                    )
            );

            document.add(new Paragraph(" "));

            document.add(
                    new Paragraph(
                            "Candidate Name: "
                                    + session.getCandidateName(),
                            headingFont
                    )
            );

            document.add(
                    new Paragraph(
                            "Email: "
                                    + session.getEmail()
                    )
            );

            document.add(
                    new Paragraph(
                            "Interview: "
                                    + session.getInterviewTitle()
                    )
            );

            document.add(
                    new Paragraph(
                            "Status: "
                                    + session.getStatus()
                    )
            );

            document.add(
                    new Paragraph(
                            "Final Score: "
                                    + session.getTotalScore()
                                    + "/100"
                    )
            );

            document.add(
                    new Paragraph(
                            "Started At: "
                                    + session.getStartedAt()
                    )
            );

            document.add(
                    new Paragraph(
                            "Completed At: "
                                    + session.getCompletedAt()
                    )
            );

            document.add(new Paragraph(" "));

            document.add(
                    new Paragraph(
                            "AI Evaluation Report",
                            headingFont
                    )
            );

            document.add(new Paragraph(" "));

            document.add(
                    new Paragraph(
                            session.getFinalReport()
                    )
            );

            document.close();

            return outputStream.toByteArray();

        } catch (Exception e) {

            throw new RuntimeException(
                    "Failed to generate PDF report",
                    e
            );
        }
    }
}