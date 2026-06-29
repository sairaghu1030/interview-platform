package com.chaitanya.interview_platform.controller;

import com.chaitanya.interview_platform.dto.LoginRequest;
import com.chaitanya.interview_platform.dto.LoginResponse;
import com.chaitanya.interview_platform.service.AuthService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public LoginResponse login(
            @RequestBody LoginRequest request
    ) {

        String token =
                authService.login(request);

        return new LoginResponse(token);
    }
}