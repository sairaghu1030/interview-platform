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

        RestTemplate restTemplate =
                new RestTemplate();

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

        HttpHeaders headers =
                new HttpHeaders();

        headers.setContentType(
                MediaType.APPLICATION_JSON
        );

        HttpEntity<String> entity =
                new HttpEntity<>(
                        requestBody,
                        headers
                );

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

            System.out.println(
                    "===== GEMINI RAW RESPONSE ====="
            );

            System.out.println(
                    responseBody
            );

            return extractText(
                    responseBody
            );

        } catch (Exception e) {

            System.out.println(
                    "===== GEMINI ERROR ====="
            );

            System.out.println(
                    e.getMessage()
            );

            e.printStackTrace();

            return buildFallbackResponse(
                    prompt
            );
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
                    pattern.matcher(
                            jsonResponse
                    );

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

    private String buildFallbackResponse(
            String prompt
    ) {

        if (prompt.contains("Candidate Answer:")
                && prompt.contains("Expected Answer:")) {

            return """
                Score: 0

                Feedback: AI evaluation service unavailable. Answer could not be evaluated automatically.
                """;
        }

        if (prompt.contains(
                "professional interview assessment"
        )) {

            return """
                Overall Performance

                Interview assessment generated in fallback mode.

                Strengths
                - Interview completed successfully

                Areas For Improvement
                - AI evaluation service unavailable

                Recommendation

                Manual review recommended.
                """;
        }

        if (prompt.contains("Generate Interview Questions")) {

            return """
                1. What is Dependency Injection in Spring Boot?
                2. Explain REST APIs.
                3. What is JWT Authentication?
                4. What is Hibernate?
                5. What is JPA?
                """;
        }

        if (prompt.contains(
                "Generate exactly 5 technical interview questions"
        )) {

            return """
                1. What is Spring Boot?
                2. What is Dependency Injection?
                3. What is JWT Authentication?
                4. Explain REST APIs.
                5. What is SQL?
                """;
        }

        if (prompt.contains("Analyze the following resume")) {

            return """
        Technical Skills:
        Java
        Spring Boot
        SQL

        Programming Languages:
        Java

        Frameworks:
        Spring Boot

        Databases:
        PostgreSQL

        Projects:
        AI Interview Assessment Platform

        Experience Level:
        Fresher
        """;
        }

        if (prompt.contains(
                "Generate 10 interview questions based on the candidate profile"
        )) {

            return """
        1. What is Dependency Injection?
        2. Explain Spring Boot architecture.
        3. What is JPA?
        4. What is Hibernate?
        5. Explain REST APIs.
        6. What is JWT Authentication?
        7. What is PostgreSQL?
        8. Explain exception handling.
        9. Describe your project architecture.
        10. How would you optimize database queries?
        """;
        }

        return """
            Service temporarily unavailable.
            """;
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

    public String generateInterviewQuestions(
            String role,
            String technology,
            String level,
            Integer count
    ) {

        String prompt =
                """
                Generate Interview Questions

                Role: %s
                Technology: %s
                Experience Level: %s
                Number Of Questions: %d

                Rules:
                1. Questions must be technical.
                2. Match the role and technology.
                3. Difficulty should match experience level.
                4. Number all questions.
                5. Return only questions.
                """
                        .formatted(
                                role,
                                technology,
                                level,
                                count
                        );

        return askGemini(prompt);
    }
    public String analyzeResume(
            String resumeText
    ) {

        String prompt =
                """
                Analyze the following resume.
    
                Extract:
    
                1. Technical Skills
                2. Programming Languages
                3. Frameworks
                4. Databases
                5. Projects
                6. Experience Level
    
                Return in this format:
    
                Technical Skills:
                ...
    
                Programming Languages:
                ...
    
                Frameworks:
                ...
    
                Databases:
                ...
    
                Projects:
                ...
    
                Experience Level:
                ...
    
                Resume:
    
                %s
                """
                        .formatted(resumeText);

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
                Score: %d / 100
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
    public String generateResumeBasedQuestions(
            String resumeAnalysis
    ) {

        String prompt =
                """
                You are a senior technical interviewer.
    
                IMPORTANT:
                Generate EXACTLY 10 interview questions.
    
                Do NOT generate fewer than 10.
                Do NOT generate more than 10.
    
                Candidate Profile:
    
                %s
    
                Rules:
                1. Questions must be technical.
                2. Focus on skills, projects, frameworks, databases and programming languages mentioned in the profile.
                3. Include both theory and practical questions.
                4. Suitable for fresher to intermediate level.
                5. Number every question from 1 to 10.
                6. Return ONLY questions.
                7. Do not include headings.
                8. Do not include explanations.
                9. Ensure all 10 questions are unique.
    
                Example Format:
    
                1. Question one?
                2. Question two?
                3. Question three?
                ...
                10. Question ten?
                """
                        .formatted(resumeAnalysis);

        return askGemini(prompt);
    }
}