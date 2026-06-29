package com.chaitanya.interview_platform.service;

import com.chaitanya.interview_platform.entity.User;
import com.chaitanya.interview_platform.repository.UserRepository;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public User registerUser(User user) {
        return userRepository.save(user);
    }
}