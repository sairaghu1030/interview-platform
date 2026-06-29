package com.chaitanya.interview_platform.repository;

import com.chaitanya.interview_platform.entity.Question;
import org.springframework.data.jpa.repository.JpaRepository;

public interface QuestionRepository
        extends JpaRepository<Question, Long> {
}