package com.chaitanya.interview_platform.controller;

import com.chaitanya.interview_platform.ai.AIService;
import com.chaitanya.interview_platform.entity.CandidateResponse;
import com.chaitanya.interview_platform.repository.CandidateResponseRepository;
import com.chaitanya.interview_platform.service.PdfService;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/results")
public class ResultController {

    private final CandidateResponseRepository repository;
    private final AIService aiService;
    private final PdfService pdfService;

    public ResultController(
            CandidateResponseRepository repository,
            AIService aiService,
            PdfService pdfService
    ) {
        this.repository = repository;
        this.aiService = aiService;
        this.pdfService = pdfService;
    }

    @GetMapping
    public List<CandidateResponse> getResults() {

        return repository.findAll();
    }

    @PostMapping("/{id}/report")
    public String generateReport(
            @PathVariable Long id
    ) {

        CandidateResponse response =
                repository.findById(id)
                        .orElseThrow();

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
                        .orElseThrow();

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
}