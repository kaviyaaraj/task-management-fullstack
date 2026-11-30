
package com.example.fullstack.controller;

import com.example.fullstack.dto.TaskRequest;
import com.example.fullstack.dto.TaskResponse;
import com.example.fullstack.service.TaskService;

import jakarta.validation.Valid;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    private final TaskService taskService;

    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    // CREATE TASK
    @PostMapping
    public TaskResponse createTask(
            Authentication authentication,
            @Valid @RequestBody TaskRequest request) {

        return taskService.createTask(
                authentication.getName(),
                request
        );
    }

    // GET ALL TASKS
    @GetMapping
    public List<TaskResponse> getAllTasks(
            Authentication authentication) {

        return taskService.getAllTasks(authentication.getName());
    }

    // GET TASK BY ID
    @GetMapping("/{id}")
    public TaskResponse getTaskById(
            @PathVariable Long id,
            Authentication authentication) {

        return taskService.getTaskById(
                id,
                authentication.getName()
        );
    }

    // UPDATE TASK
    @PutMapping("/{id}")
    public TaskResponse updateTask(
            @PathVariable Long id,
            Authentication authentication,
            @Valid @RequestBody TaskRequest request) {

        return taskService.updateTask(
                id,
                authentication.getName(),
                request
        );
    }

    // DELETE TASK
    @DeleteMapping("/{id}")
    public String deleteTask(
            @PathVariable Long id,
            Authentication authentication) {

        return taskService.deleteTask(
                id,
                authentication.getName()
        );
    }
}
