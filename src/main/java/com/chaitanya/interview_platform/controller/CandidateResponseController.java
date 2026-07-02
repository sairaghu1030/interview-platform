package com.chaitanya.interview_platform.controller;

import com.chaitanya.interview_platform.entity.CandidateResponse;
import com.chaitanya.interview_platform.service.CandidateResponseService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/responses")
public class CandidateResponseController {

    private final CandidateResponseService service;

    public CandidateResponseController(
            CandidateResponseService service) {

        this.service = service;
    }

    @GetMapping("/test")
    public String test() {
        return "Response API Working";
    }

    @PostMapping
    public CandidateResponse submitResponse(
            @RequestBody CandidateResponse response) {

        return service.saveResponse(response);
    }
}