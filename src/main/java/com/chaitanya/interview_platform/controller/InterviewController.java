package com.chaitanya.interview_platform.controller;

import com.chaitanya.interview_platform.entity.Interview;
import com.chaitanya.interview_platform.entity.Question;
import com.chaitanya.interview_platform.service.InterviewService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/interviews")
public class InterviewController {

    private final InterviewService interviewService;

    public InterviewController(
            InterviewService interviewService
    ) {
        this.interviewService = interviewService;
    }

    @PostMapping
    public Interview createInterview(
            @RequestBody Interview interview
    ) {
        return interviewService.createInterview(
                interview
        );
    }

    @GetMapping
    public List<Interview> getAllInterviews() {
        return interviewService.getAllInterviews();
    }

    @GetMapping("/{id}")
    public Interview getInterviewById(
            @PathVariable Long id
    ) {
        return interviewService.getInterviewById(
                id
        );
    }

    @PutMapping("/{id}")
    public Interview updateInterview(
            @PathVariable Long id,
            @RequestBody Interview interview
    ) {
        return interviewService.updateInterview(
                id,
                interview
        );
    }

    @DeleteMapping("/{id}")
    public String deleteInterview(
            @PathVariable Long id
    ) {
        interviewService.deleteInterview(id);

        return "Interview deleted successfully";
    }

    // ==========================================
    // Resume Based Question Generation
    // ==========================================

    @PostMapping(
            "/{interviewId}/generate-from-session/{sessionId}"
    )
    public List<Question> generateQuestionsFromSession(
            @PathVariable Long interviewId,
            @PathVariable Long sessionId
    ) {

        return interviewService
                .generateQuestionsFromSession(
                        interviewId,
                        sessionId
                );
    }
}