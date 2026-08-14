package com.chaitanya.interview_platform.controller;

import com.chaitanya.interview_platform.entity.User;
import com.chaitanya.interview_platform.repository.UserRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
public class AdminSetupController {

    private final UserRepository userRepository;

    public AdminSetupController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @PutMapping("/make-admin/{email}")
    public String makeAdmin(@PathVariable String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setRole(User.Role.ADMIN);

        userRepository.save(user);

        return "User promoted to ADMIN";
    }
}