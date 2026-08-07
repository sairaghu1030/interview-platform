package com.chaitanya.interview_platform.repository;

import com.chaitanya.interview_platform.entity.Result;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ResultRepository extends JpaRepository<Result, Long> {

    List<Result> findAllByOrderByTotalScoreDesc();

    List<Result> findByStatus(String status);

    long countByStatus(String status);
}