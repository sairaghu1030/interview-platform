package com.chaitanya.interview_platform.controller;

import com.chaitanya.interview_platform.ai.AIService;
import com.chaitanya.interview_platform.dto.GeminiRequest;
import com.chaitanya.interview_platform.dto.GenerateInterviewRequest;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
public class AIController {

    private final AIService aiService;

    public AIController(AIService aiService) {
        this.aiService = aiService;
    }

    @PostMapping("/ask")
    public String askAI(
            @RequestBody GeminiRequest request
    ) {

        return aiService.askGemini(
                request.getPrompt()
        );
    }
}