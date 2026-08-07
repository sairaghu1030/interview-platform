package com.chaitanya.interview_platform.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

@Service
public class JwtService {

    private static final String SECRET_KEY =
            "MyVerySecretKeyForInterviewPlatformProject2026SecureKey123456";

    private final SecretKey key =
            Keys.hmacShaKeyFor(
                    SECRET_KEY.getBytes()
            );

    public String generateToken(
            String email,
            String role
    ) {

        Map<String, Object> claims =
                new HashMap<>();

        claims.put(
                "role",
                role
        );

        return Jwts.builder()
                .claims(claims)
                .subject(email)
                .issuedAt(
                        new Date()
                )
                .expiration(
                        new Date(
                                System.currentTimeMillis()
                                        + 1000L * 60 * 60 * 24
                        )
                )
                .signWith(key)
                .compact();
    }

    public String extractEmail(
            String token
    ) {

        Claims claims =
                extractAllClaims(
                        token
                );

        return claims.getSubject();
    }

    public String extractRole(
            String token
    ) {

        Claims claims =
                extractAllClaims(
                        token
                );

        return claims.get(
                "role",
                String.class
        );
    }

    public boolean isTokenValid(
            String token
    ) {

        try {

            extractAllClaims(
                    token
            );

            return true;

        } catch (Exception e) {

            return false;
        }
    }

    private Claims extractAllClaims(
            String token
    ) {

        return Jwts.parser()
                .verifyWith(key)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }
}