package com.chaitanya.interview_platform.service;

import com.chaitanya.interview_platform.entity.Result;
import com.chaitanya.interview_platform.repository.ResultRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DashboardService {

    private final ResultRepository resultRepository;

    public DashboardService(ResultRepository resultRepository) {
        this.resultRepository = resultRepository;
    }

    public Double getAverageScore() {

        List<Result> results = resultRepository.findAll();

        if (results.isEmpty()) {
            return 0.0;
        }

        return results.stream()
                .mapToInt(Result::getTotalScore)
                .average()
                .orElse(0.0);
    }

    public Integer getTopScore() {

        return resultRepository.findAll()
                .stream()
                .mapToInt(Result::getTotalScore)
                .max()
                .orElse(0);
    }

    public Integer getLowestScore() {

        return resultRepository.findAll()
                .stream()
                .mapToInt(Result::getTotalScore)
                .min()
                .orElse(0);
    }

    public Long getExcellentCandidates() {

        return resultRepository.findAll()
                .stream()
                .filter(result -> result.getTotalScore() >= 80)
                .count();
    }
}