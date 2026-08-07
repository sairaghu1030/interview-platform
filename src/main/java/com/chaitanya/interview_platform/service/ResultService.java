package com.chaitanya.interview_platform.service;

import com.chaitanya.interview_platform.entity.Result;
import com.chaitanya.interview_platform.repository.ResultRepository;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class ResultService {

    private final ResultRepository resultRepository;

    public ResultService(
            ResultRepository resultRepository
    ) {
        this.resultRepository = resultRepository;
    }

    public Result saveResult(
            Result result
    ) {
        return resultRepository.save(result);
    }

    public List<Result> getAllResults() {
        return resultRepository.findAll();
    }

    public List<Result> getLeaderboard() {
        return resultRepository.findAllByOrderByTotalScoreDesc();
    }

    public String getRecommendation(
            int score
    ) {

        if (score >= 85) {
            return "Strong Hire";
        }

        if (score >= 70) {
            return "Hire";
        }

        if (score >= 55) {
            return "Consider";
        }

        return "Reject";
    }

    public Result getTopPerformer() {

        List<Result> results =
                getLeaderboard();

        if (results.isEmpty()) {
            return null;
        }

        return results.get(0);
    }

    public double getAverageScore() {

        List<Result> results =
                resultRepository.findAll();

        if (results.isEmpty()) {
            return 0;
        }

        return results.stream()
                .mapToInt(Result::getTotalScore)
                .average()
                .orElse(0);
    }

    public Map<String, Object> getAnalytics() {

        List<Result> results =
                resultRepository.findAll();

        long strongHireCount = results.stream()
                .filter(r -> r.getTotalScore() >= 85)
                .count();

        long hireCount = results.stream()
                .filter(r ->
                        r.getTotalScore() >= 70
                                && r.getTotalScore() < 85
                )
                .count();

        long considerCount = results.stream()
                .filter(r ->
                        r.getTotalScore() >= 55
                                && r.getTotalScore() < 70
                )
                .count();

        long rejectCount = results.stream()
                .filter(r -> r.getTotalScore() < 55)
                .count();

        Map<String, Object> analytics =
                new HashMap<>();

        analytics.put(
                "totalCandidates",
                results.size()
        );

        analytics.put(
                "averageScore",
                getAverageScore()
        );

        analytics.put(
                "strongHireCount",
                strongHireCount
        );

        analytics.put(
                "hireCount",
                hireCount
        );

        analytics.put(
                "considerCount",
                considerCount
        );

        analytics.put(
                "rejectCount",
                rejectCount
        );

        analytics.put(
                "topPerformer",
                getTopPerformer()
        );

        return analytics;
    }
}