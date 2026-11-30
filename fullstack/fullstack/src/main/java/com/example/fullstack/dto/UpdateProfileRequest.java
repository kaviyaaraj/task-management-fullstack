package com.example.fullstack.dto;

public record UpdateProfileRequest(
        String username,
        String email
) {
}
