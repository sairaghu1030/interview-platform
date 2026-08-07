package com.chaitanya.interview_platform.repository;

import com.chaitanya.interview_platform.entity.InterviewSession;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface InterviewSessionRepository
        extends JpaRepository<InterviewSession, Long> {

    List<InterviewSession> findByEmail(
            String email
    );

    Optional<InterviewSession> findTopByEmailOrderByIdDesc(
            String email
    );
}