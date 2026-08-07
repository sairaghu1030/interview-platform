package com.chaitanya.interview_platform.controller;

import com.chaitanya.interview_platform.entity.CandidateResponse;
import com.chaitanya.interview_platform.service.CandidateResponseService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/responses")
@CrossOrigin(origins = "*")
public class CandidateResponseController {

    private final CandidateResponseService service;

    public CandidateResponseController(
            CandidateResponseService service
    ) {
        this.service = service;
    }

    @GetMapping("/test")
    public String test() {
        return "Response API Working";
    }

    @PostMapping
    public CandidateResponse submitResponse(
            @RequestBody CandidateResponse response
    ) {

        return service.saveResponse(response);
    }

    @GetMapping
    public List<CandidateResponse> getAllResponses() {

        return service.getAllResponses();
    }

    @GetMapping("/{id}")
    public CandidateResponse getResponseById(
            @PathVariable Long id
    ) {

        return service.getResponseById(id);
    }

    @GetMapping("/session/{sessionId}")
    public List<CandidateResponse> getResponsesBySession(
            @PathVariable Long sessionId
    ) {

        return service.getResponsesBySession(
                sessionId
        );
    }

    @DeleteMapping("/{id}")
    public String deleteResponse(
            @PathVariable Long id
    ) {

        service.deleteResponse(id);

        return "Response deleted successfully";
    }
}