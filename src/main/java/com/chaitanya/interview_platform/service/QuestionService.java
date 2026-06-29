package com.chaitanya.interview_platform.service;

import com.chaitanya.interview_platform.entity.Question;
import com.chaitanya.interview_platform.repository.QuestionRepository;
import org.springframework.stereotype.Service;

@Service
public class QuestionService {

    private final QuestionRepository questionRepository;

    public QuestionService(
            QuestionRepository questionRepository) {

        this.questionRepository = questionRepository;
    }

    public Question createQuestion(
            Question question) {

        return questionRepository.save(question);
    }
}