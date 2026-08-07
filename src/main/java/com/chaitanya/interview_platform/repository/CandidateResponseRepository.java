package com.chaitanya.interview_platform.repository;

import java.util.List;

import com.chaitanya.interview_platform.entity.CandidateResponse;
import com.chaitanya.interview_platform.entity.InterviewSession;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface CandidateResponseRepository
        extends JpaRepository<CandidateResponse, Long> {

    @Query("""
            SELECT AVG(c.score)
            FROM CandidateResponse c
            WHERE c.score IS NOT NULL
            """)
    Double getAverageScore();

    @Query("""
            SELECT MAX(c.score)
            FROM CandidateResponse c
            WHERE c.score IS NOT NULL
            """)
    Integer getTopScore();

    @Query("""
            SELECT MIN(c.score)
            FROM CandidateResponse c
            WHERE c.score IS NOT NULL
            """)
    Integer getLowestScore();

    @Query("""
        SELECT COUNT(c)
        FROM CandidateResponse c
        WHERE c.score >= 80
        """)
    Long getExcellentCandidatesCount();

    @Query("""
       SELECT c
       FROM CandidateResponse c
       ORDER BY c.score DESC
       """)
    List<CandidateResponse> findTopCandidates();

    List<CandidateResponse> findByEmail(
            String email
    );

    List<CandidateResponse> findByInterviewSession(
            InterviewSession interviewSession
    );
}