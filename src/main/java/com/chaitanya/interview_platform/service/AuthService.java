package com.chaitanya.interview_platform.service;

import com.chaitanya.interview_platform.dto.LoginRequest;
import com.chaitanya.interview_platform.dto.RegisterRequest;
import com.chaitanya.interview_platform.entity.User;
import com.chaitanya.interview_platform.repository.UserRepository;
import com.chaitanya.interview_platform.security.JwtService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final JwtService jwtService;
    private final BCryptPasswordEncoder passwordEncoder;

    public AuthService(
            UserRepository userRepository,
            JwtService jwtService,
            BCryptPasswordEncoder passwordEncoder
    ) {
        this.userRepository = userRepository;
        this.jwtService = jwtService;
        this.passwordEncoder = passwordEncoder;
    }

    // ================= LOGIN =================

    public User authenticate(LoginRequest request) {

        User user = userRepository.findByEmail(
                        request.getEmail()
                )
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword())) {

            throw new RuntimeException("Invalid Password");
        }

        return user;
    }

    // ================= REGISTER =================

    public User register(RegisterRequest request) {

        if (userRepository.findByEmail(
                request.getEmail()
        ).isPresent()) {

            throw new RuntimeException(
                    "Email already exists"
            );
        }

        if (!request.getPassword().equals(
                request.getConfirmPassword()
        )) {

            throw new RuntimeException(
                    "Passwords do not match"
            );
        }

        User user = new User();

        user.setFullName(
                request.getFullName()
        );

        user.setEmail(
                request.getEmail()
        );

        user.setPassword(
                passwordEncoder.encode(
                        request.getPassword()
                )
        );

        user.setRole(
                User.Role.CANDIDATE
        );

        return userRepository.save(user);
    }

    // ================= JWT =================

    public String generateToken(User user) {

        return jwtService.generateToken(
                user.getEmail(),
                user.getRole().name()
        );
    }
}