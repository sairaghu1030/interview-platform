package com.chaitanya.interview_platform.controller;

import com.chaitanya.interview_platform.entity.User;
import com.chaitanya.interview_platform.service.UserService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(
            UserService userService
    ) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public User registerUser(
            @RequestBody User user
    ) {

        return userService.registerUser(
                user
        );
    }

    @GetMapping("/roles")
    public User.Role[] getAvailableRoles() {

        return User.Role.values();
    }
}