package com.chaitanya.interview_platform.ai;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class AIService {

    @Value("${gemini.api.key}")
    private String apiKey;

    public String askGemini(String prompt) {

        String url =
                "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key="
                        + apiKey;

        RestTemplate restTemplate = new RestTemplate();

        String escapedPrompt = prompt
                .replace("\\", "\\\\")
                .replace("\"", "\\\"")
                .replace("\n", "\\n")
                .replace("\r", "");

        String requestBody =
                """
                {
                  "contents": [{
                    "parts": [{
                      "text": "%s"
                    }]
                  }]
                }
                """.formatted(escapedPrompt);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        HttpEntity<String> entity =
                new HttpEntity<>(requestBody, headers);

        try {

            ResponseEntity<String> response =
                    restTemplate.exchange(
                            url,
                            HttpMethod.POST,
                            entity,
                            String.class
                    );

            String responseBody =
                    response.getBody();

            System.out.println("===== GEMINI RAW RESPONSE =====");
            System.out.println(responseBody);

            return extractText(responseBody);

        } catch (Exception e) {

            System.out.println("===== GEMINI ERROR =====");
            System.out.println(e.getMessage());

            e.printStackTrace();

            return "Gemini Error";
        }
    }

    private String extractText(
            String jsonResponse
    ) {

        try {

            Pattern pattern =
                    Pattern.compile(
                            "\"text\"\\s*:\\s*\"(.*?)\"",
                            Pattern.DOTALL
                    );

            Matcher matcher =
                    pattern.matcher(jsonResponse);

            if (matcher.find()) {

                return matcher.group(1)
                        .replace("\\n", "\n")
                        .replace("\\\"", "\"")
                        .trim();
            }

        } catch (Exception e) {

            e.printStackTrace();
        }

        return jsonResponse;
    }

    public String generateQuestions(
            String skill
    ) {

        String prompt =
                """
                You are a technical interviewer.

                Generate 5 interview questions for:

                %s

                Rules:
                1. Questions should be suitable for freshers.
                2. Keep questions technical.
                3. Number the questions.
                4. Return only questions.
                """
                        .formatted(skill);

        return askGemini(prompt);
    }

    public String generateInterviewFeedback(
            String candidateName,
            int totalScore
    ) {

        String prompt =
                """
                Candidate Name:
                %s

                Total Score:
                %d

                Provide professional interview feedback.

                Include:
                1. Strengths
                2. Areas for improvement
                3. Final recommendation

                Keep response under 150 words.
                """
                        .formatted(
                                candidateName,
                                totalScore
                        );

        return askGemini(prompt);
    }

    public String generateAndReturnQuestions(
            String skill
    ) {

        String prompt =
                """
                Generate exactly 5 technical interview questions
                for %s.

                Return only questions.

                Example:

                1. Question
                2. Question
                3. Question
                4. Question
                5. Question
                """
                        .formatted(skill);

        return askGemini(prompt);
    }
    public String generateInterviewReport(
            String candidateName,
            Integer score,
            String feedback
    ) {

        String prompt =
                """
                Create a professional interview assessment.
    
                Candidate Name: %s
                Score: %d / 10
                Feedback: %s
    
                IMPORTANT:
                - Do NOT repeat candidate name.
                - Do NOT repeat score.
                - Do NOT use markdown symbols like ** or ##.
                - Start directly with Overall Performance.
                - Include:
                  1. Overall Performance
                  2. Strengths
                  3. Areas For Improvement
                  4. Recommendation
                - Keep under 150 words.
                """
                        .formatted(
                                candidateName,
                                score,
                                feedback
                        );

        return askGemini(prompt);
    }
}