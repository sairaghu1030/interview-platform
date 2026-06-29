package com.chaitanya.interview_platform.controller;

import com.chaitanya.interview_platform.entity.Result;
import com.chaitanya.interview_platform.service.ResultService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/results")
public class ResultController {

    private final ResultService resultService;

    public ResultController(ResultService resultService) {
        this.resultService = resultService;
    }

    @PostMapping
    public Result saveResult(@RequestBody Result result) {
        return resultService.saveResult(result);
    }

    @GetMapping
    public List<Result> getAllResults() {
        return resultService.getAllResults();
    }

    @GetMapping("/leaderboard")
    public List<Result> getLeaderboard() {
        return resultService.getLeaderboard();
    }
}