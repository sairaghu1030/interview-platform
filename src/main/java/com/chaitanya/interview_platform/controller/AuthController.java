package com.chaitanya.interview_platform.controller;

import com.chaitanya.interview_platform.dto.LoginRequest;
import com.chaitanya.interview_platform.dto.LoginResponse;
import com.chaitanya.interview_platform.dto.RegisterRequest;
import com.chaitanya.interview_platform.dto.RegisterResponse;
import com.chaitanya.interview_platform.entity.User;
import com.chaitanya.interview_platform.service.AuthService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(
            AuthService authService
    ) {
        this.authService = authService;
    }

    // ================= LOGIN =================

    @PostMapping("/login")
    public LoginResponse login(
            @RequestBody LoginRequest request
    ) {

        User user =
                authService.authenticate(request);

        String token =
                authService.generateToken(user);

        return new LoginResponse(
                token,
                user.getEmail(),
                user.getFullName(),
                user.getRole().name()
        );
    }

    // ================= REGISTER =================

    @PostMapping("/register")
    public RegisterResponse register(
            @RequestBody RegisterRequest request
    ) {

        authService.register(request);

        return new RegisterResponse(
                "Registration Successful"
        );
    }
}