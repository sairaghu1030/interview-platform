package com.chaitanya.interview_platform.repository;

import com.chaitanya.interview_platform.entity.Interview;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InterviewRepository
        extends JpaRepository<Interview, Long> {
}