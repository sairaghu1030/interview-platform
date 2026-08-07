package com.chaitanya.interview_platform.controller;

import com.chaitanya.interview_platform.ai.AIService;
import com.chaitanya.interview_platform.entity.CandidateResponse;
import com.chaitanya.interview_platform.entity.Result;
import com.chaitanya.interview_platform.repository.CandidateResponseRepository;
import com.chaitanya.interview_platform.service.PdfService;
import com.chaitanya.interview_platform.service.ResultService;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/results")
public class ResultController {

    private final CandidateResponseRepository repository;
    private final AIService aiService;
    private final PdfService pdfService;
    private final ResultService resultService;

    public ResultController(
            CandidateResponseRepository repository,
            AIService aiService,
            PdfService pdfService,
            ResultService resultService
    ) {
        this.repository = repository;
        this.aiService = aiService;
        this.pdfService = pdfService;
        this.resultService = resultService;
    }

    @GetMapping
    public List<Result> getResults() {
        return resultService.getAllResults();
    }

    @GetMapping("/candidate/{email}")
    public List<CandidateResponse> getCandidateResults(
            @PathVariable String email
    ) {
        return repository.findByEmail(email);
    }

    @GetMapping("/{id}")
    public CandidateResponse getResultById(
            @PathVariable Long id
    ) {
        return repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Result not found"));
    }

    @PostMapping("/{id}/report")
    public String generateReport(
            @PathVariable Long id
    ) {

        CandidateResponse response =
                repository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException("Result not found"));

        String report =
                aiService.generateInterviewReport(
                        response.getCandidateName(),
                        response.getScore(),
                        response.getFeedback()
                );

        response.setReport(report);

        repository.save(response);

        return report;
    }

    @GetMapping("/{id}/pdf")
    public ResponseEntity<byte[]> downloadPdf(
            @PathVariable Long id
    ) {

        CandidateResponse response =
                repository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException("Result not found"));

        byte[] pdf =
                pdfService.generateInterviewReportPdf(
                        response
                );

        return ResponseEntity.ok()
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=interview-report.pdf"
                )
                .contentType(
                        MediaType.APPLICATION_PDF
                )
                .body(pdf);
    }

    @GetMapping("/leaderboard")
    public List<Result> getLeaderboard() {
        return resultService.getLeaderboard();
    }

    @GetMapping("/rankings")
    public List<String> getRankings() {

        List<Result> results =
                resultService.getLeaderboard();

        List<String> rankings =
                new ArrayList<>();

        int rank = 1;

        for (Result result : results) {

            rankings.add(
                    "Rank "
                            + rank++
                            + " | Candidate: "
                            + result.getCandidateName()
                            + " | Score: "
                            + result.getTotalScore()
                            + " | Recommendation: "
                            + resultService.getRecommendation(
                            result.getTotalScore()
                    )
            );
        }

        return rankings;
    }

    @GetMapping("/analytics")
    public Map<String, Object> getAnalytics() {
        return resultService.getAnalytics();
    }

    @GetMapping("/top-performer")
    public Result getTopPerformer() {
        return resultService.getTopPerformer();
    }

    @GetMapping("/average-score")
    public double getAverageScore() {
        return resultService.getAverageScore();
    }
}