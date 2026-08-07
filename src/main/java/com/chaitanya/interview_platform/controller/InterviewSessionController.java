package com.chaitanya.interview_platform.controller;

import com.chaitanya.interview_platform.entity.InterviewSession;
import com.chaitanya.interview_platform.service.InterviewSessionService;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/interview-sessions")
public class InterviewSessionController {

    private final InterviewSessionService service;

    public InterviewSessionController(
            InterviewSessionService service
    ) {
        this.service = service;
    }

    @PostMapping("/start")
    public InterviewSession startInterview(
            @RequestBody InterviewSession session
    ) {
        return service.startInterview(session);
    }

    @PostMapping("/{id}/complete")
    public InterviewSession completeInterview(
            @PathVariable Long id
    ) {
        return service.completeInterview(id);
    }

    @GetMapping("/candidate/{email}")
    public List<InterviewSession> getCandidateSessions(
            @PathVariable String email
    ) {
        return service.getCandidateSessions(email);
    }

    @GetMapping("/{id}")
    public InterviewSession getSessionById(
            @PathVariable Long id
    ) {
        return service.getSessionById(id);
    }

    @GetMapping("/{id}/pdf")
    public ResponseEntity<byte[]> downloadPdfReport(
            @PathVariable Long id
    ) {

        byte[] pdfBytes =
                service.generatePdfReport(id);

        return ResponseEntity.ok()
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=Interview_Report_" + id + ".pdf"
                )
                .contentType(
                        MediaType.APPLICATION_PDF
                )
                .body(pdfBytes);
    }

    @GetMapping("/test")
    public String test() {
        return "Interview Session API Working";
    }
}