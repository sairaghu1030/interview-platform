package com.chaitanya.interview_platform.controller;

import com.chaitanya.interview_platform.ai.AIService;
import com.chaitanya.interview_platform.entity.Interview;
import com.chaitanya.interview_platform.entity.InterviewSession;
import com.chaitanya.interview_platform.service.InterviewService;
import com.chaitanya.interview_platform.service.InterviewSessionService;
import com.chaitanya.interview_platform.service.ResumeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/resume")
@CrossOrigin(origins = "*")
public class ResumeController {

    @Autowired
    private ResumeService resumeService;

    @Autowired
    private AIService aiService;

    @Autowired
    private InterviewSessionService interviewSessionService;

    @Autowired
    private InterviewService interviewService;

    @PostMapping("/upload/{sessionId}")
    public ResponseEntity<?> uploadResume(
            @PathVariable Long sessionId,
            @RequestParam("file") MultipartFile file
    ) {

        try {

            String extractedText =
                    resumeService.uploadResume(file);

            String analysis =
                    aiService.analyzeResume(
                            extractedText
                    );

            InterviewSession session =
                    interviewSessionService.saveResumeAnalysis(
                            sessionId,
                            extractedText,
                            analysis
                    );

            Interview interview =
                    new Interview();

            interview.setTitle(
                    "Resume Based Interview"
            );

            interview.setDescription(
                    "AI Generated Interview"
            );

            interview.setDurationMinutes(
                    30
            );

            Interview savedInterview =
                    interviewService.createInterview(
                            interview
                    );

            interviewService.generateQuestionsFromSession(
                    savedInterview.getId(),
                    sessionId
            );

            interviewSessionService.saveInterviewId(
                    sessionId,
                    savedInterview.getId()
            );

            Map<String, Object> response =
                    new HashMap<>();

            response.put(
                    "sessionId",
                    sessionId
            );

            response.put(
                    "interviewId",
                    savedInterview.getId()
            );

            response.put(
                    "analysis",
                    analysis
            );

            response.put(
                    "skills",
                    session.getExtractedSkills()
            );

            response.put(
                    "projects",
                    session.getExtractedProjects()
            );

            return ResponseEntity.ok(
                    response
            );

        } catch (Exception e) {

            e.printStackTrace();

            return ResponseEntity
                    .badRequest()
                    .body(
                            "Resume upload failed: "
                                    + e.getMessage()
                    );
        }
    }
}