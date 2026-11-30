
package com.example.fullstack.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public record TaskRequest(

        @NotBlank(message = "Task title is required")
        @Size(max = 100, message = "Title cannot exceed 100 characters")
        String title,

        @Size(max = 500, message = "Description cannot exceed 500 characters")
        String description,

        @NotBlank(message = "Task status is required")
        @Pattern(
                regexp = "PENDING|IN_PROGRESS|COMPLETED",
                message = "Status must be PENDING, IN_PROGRESS, or COMPLETED"
        )
        String status,

        LocalDate dueDate

) {
}
