package com.chaitanya.interview_platform.service;

import com.chaitanya.interview_platform.entity.User;
import com.chaitanya.interview_platform.repository.UserRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    public UserService(
            UserRepository userRepository,
            BCryptPasswordEncoder passwordEncoder
    ) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public User registerUser(
            User user
    ) {

        if (userRepository.findByEmail(
                user.getEmail()
        ).isPresent()) {

            throw new IllegalArgumentException(
                    "Email already registered. Please login."
            );
        }

        user.setPassword(
                passwordEncoder.encode(
                        user.getPassword()
                )
        );

        if (user.getRole() == null) {

            user.setRole(
                    User.Role.CANDIDATE
            );
        }

        return userRepository.save(
                user
        );
    }
}