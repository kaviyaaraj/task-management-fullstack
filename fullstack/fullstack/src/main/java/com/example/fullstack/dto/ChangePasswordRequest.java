package com.example.fullstack.dto;

public record ChangePasswordRequest(
        String currentPassword,
        String newPassword
) {
}
