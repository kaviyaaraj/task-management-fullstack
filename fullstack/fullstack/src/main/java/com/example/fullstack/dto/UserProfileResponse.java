package com.example.fullstack.dto;

public record UserProfileResponse(
        String username,
        String email,
        String role
) {
}
