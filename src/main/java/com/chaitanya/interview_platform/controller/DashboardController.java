package com.chaitanya.interview_platform.controller;

import com.chaitanya.interview_platform.dto.DashboardStatsResponse;
import com.chaitanya.interview_platform.dto.TopCandidateResponse;
import com.chaitanya.interview_platform.repository.CandidateResponseRepository;
import com.chaitanya.interview_platform.repository.InterviewRepository;
import com.chaitanya.interview_platform.repository.QuestionRepository;
import com.chaitanya.interview_platform.repository.ResultRepository;
import com.chaitanya.interview_platform.service.DashboardService;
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
    private final DashboardService dashboardService;
    private final ResultRepository resultRepository;

    public DashboardController(
            CandidateResponseRepository candidateRepository,
            QuestionRepository questionRepository,
            InterviewRepository interviewRepository,
            DashboardService dashboardService,
            ResultRepository resultRepository
    ) {
        this.candidateRepository = candidateRepository;
        this.questionRepository = questionRepository;
        this.interviewRepository = interviewRepository;
        this.dashboardService = dashboardService;
        this.resultRepository = resultRepository;
    }

    @GetMapping("/stats")
    public DashboardStatsResponse getStats() {

        long totalCandidates = candidateRepository.count();
        long totalQuestions = questionRepository.count();
        long totalInterviews = interviewRepository.count();

        Double avgScore = dashboardService.getAverageScore();
        Integer topScore = dashboardService.getTopScore();
        Integer lowestScore = dashboardService.getLowestScore();
        Long excellentCandidates = dashboardService.getExcellentCandidates();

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
                .map(candidate -> new TopCandidateResponse(
                        candidate.getCandidateName(),
                        candidate.getScore()
                ))
                .collect(Collectors.toList());
    }
}