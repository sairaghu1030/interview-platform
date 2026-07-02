package com.chaitanya.interview_platform.controller;

import com.chaitanya.interview_platform.dto.DashboardStatsResponse;
import com.chaitanya.interview_platform.dto.TopCandidateResponse;
import com.chaitanya.interview_platform.entity.CandidateResponse;
import com.chaitanya.interview_platform.repository.CandidateResponseRepository;
import com.chaitanya.interview_platform.repository.InterviewRepository;
import com.chaitanya.interview_platform.repository.QuestionRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final CandidateResponseRepository candidateRepository;
    private final QuestionRepository questionRepository;
    private final InterviewRepository interviewRepository;

    public DashboardController(
            CandidateResponseRepository candidateRepository,
            QuestionRepository questionRepository,
            InterviewRepository interviewRepository
    ) {
        this.candidateRepository = candidateRepository;
        this.questionRepository = questionRepository;
        this.interviewRepository = interviewRepository;
    }

    @GetMapping("/stats")
    public DashboardStatsResponse getStats() {

        long totalCandidates = candidateRepository.count();
        long totalQuestions = questionRepository.count();
        long totalInterviews = interviewRepository.count();

        Double avgScore = candidateRepository.getAverageScore();
        Integer topScore = candidateRepository.getTopScore();
        Integer lowestScore = candidateRepository.getLowestScore();
        Long excellentCandidates =
                candidateRepository.getExcellentCandidatesCount();

        if (avgScore == null) {
            avgScore = 0.0;
        }

        if (topScore == null) {
            topScore = 0;
        }

        if (lowestScore == null) {
            lowestScore = 0;
        }

        if (excellentCandidates == null) {
            excellentCandidates = 0L;
        }

        return new DashboardStatsResponse(
                totalCandidates,
                totalQuestions,
                totalInterviews,
                Math.round(avgScore * 100.0) / 100.0,
                topScore,
                lowestScore,
                excellentCandidates
        );
    }

    @GetMapping("/top-candidates")
    public List<TopCandidateResponse> getTopCandidates() {

        return candidateRepository.findTopCandidates()
                .stream()
                .limit(5)
                .map(candidate ->
                        new TopCandidateResponse(
                                candidate.getCandidateName(),
                                candidate.getScore()
                        )
                )
                .collect(Collectors.toList());
    }
}