package com.chaitanya.interview_platform.repository;

import com.chaitanya.interview_platform.entity.CandidateResponse;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CandidateResponseRepository
        extends JpaRepository<CandidateResponse, Long> {
}