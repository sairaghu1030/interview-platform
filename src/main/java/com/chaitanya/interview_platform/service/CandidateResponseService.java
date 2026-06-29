package com.chaitanya.interview_platform.service;

import com.chaitanya.interview_platform.entity.CandidateResponse;
import com.chaitanya.interview_platform.entity.Question;
import com.chaitanya.interview_platform.repository.CandidateResponseRepository;
import com.chaitanya.interview_platform.repository.QuestionRepository;
import org.springframework.stereotype.Service;

@Service
public class CandidateResponseService {

    private final CandidateResponseRepository repository;
    private final QuestionRepository questionRepository;

    public CandidateResponseService(
            CandidateResponseRepository repository,
            QuestionRepository questionRepository) {

        this.repository = repository;
        this.questionRepository = questionRepository;
    }

    public CandidateResponse saveResponse(
            CandidateResponse response) {

        Long questionId =
                response.getQuestion().getId();

        Question question =
                questionRepository.findById(questionId)
                        .orElseThrow();

        String expectedAnswer =
                question.getExpectedAnswer();

        String candidateAnswer =
                response.getAnswer();

        int score =
                calculateScore(expectedAnswer,
                        candidateAnswer);

        response.setQuestion(question);
        response.setScore(score);

        return repository.save(response);
    }

    private int calculateScore(
            String expectedAnswer,
            String candidateAnswer) {

        expectedAnswer =
                expectedAnswer.toLowerCase();

        candidateAnswer =
                candidateAnswer.toLowerCase();

        int matchedWords = 0;

        String[] words =
                expectedAnswer.split(" ");

        for (String word : words) {

            if (candidateAnswer.contains(word)) {
                matchedWords++;
            }
        }

        return (matchedWords * 100)
                / words.length;
    }
}