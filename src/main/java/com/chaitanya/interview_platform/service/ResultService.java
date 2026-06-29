package com.chaitanya.interview_platform.service;

import com.chaitanya.interview_platform.entity.Result;
import com.chaitanya.interview_platform.repository.ResultRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ResultService {

    private final ResultRepository resultRepository;

    public ResultService(ResultRepository resultRepository) {
        this.resultRepository = resultRepository;
    }

    public Result saveResult(Result result) {
        return resultRepository.save(result);
    }

    public List<Result> getAllResults() {
        return resultRepository.findAll();
    }

    public List<Result> getLeaderboard() {
        return resultRepository.findAllByOrderByTotalScoreDesc();
    }
}