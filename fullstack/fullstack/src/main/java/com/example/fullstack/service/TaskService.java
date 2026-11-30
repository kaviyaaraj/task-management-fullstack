
package com.example.fullstack.service;

import com.example.fullstack.dto.TaskRequest;
import com.example.fullstack.dto.TaskResponse;
import com.example.fullstack.entity.Task;
import com.example.fullstack.entity.User;
import com.example.fullstack.repository.TaskRepository;
import com.example.fullstack.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class TaskService {

    private final TaskRepository taskRepository;
    private final UserRepository userRepository;

    public TaskService(
            TaskRepository taskRepository,
            UserRepository userRepository) {

        this.taskRepository = taskRepository;
        this.userRepository = userRepository;
    }

    // CREATE TASK
    public TaskResponse createTask(String username, TaskRequest request) {

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"
                ));

        Task task = new Task();

        task.setTitle(request.title());
        task.setDescription(request.description());
        task.setStatus(request.status() == null ? "PENDING" : request.status());
        task.setDueDate(request.dueDate());
        task.setUser(user);

        Task savedTask = taskRepository.save(task);

        return convertToResponse(savedTask);
    }

    // GET ALL USER TASKS
    public List<TaskResponse> getAllTasks(String username) {

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"
                ));

        return taskRepository.findByUser(user)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // GET TASK BY ID
    public TaskResponse getTaskById(Long id, String username) {

        Task task = taskRepository.findById(id)
                .filter(t -> t.getUser().getUsername().equals(username))
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Task not found"
                ));

        return convertToResponse(task);
    }

    // UPDATE TASK
    public TaskResponse updateTask(
            Long id,
            String username,
            TaskRequest request) {

        Task task = taskRepository.findById(id)
                .filter(t -> t.getUser().getUsername().equals(username))
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Task not found"
                ));

        task.setTitle(request.title());
        task.setDescription(request.description());
        task.setStatus(request.status());
        task.setDueDate(request.dueDate());

        Task updatedTask = taskRepository.save(task);

        return convertToResponse(updatedTask);
    }

    // DELETE TASK
    public String deleteTask(Long id, String username) {

        Task task = taskRepository.findById(id)
                .filter(t -> t.getUser().getUsername().equals(username))
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Task not found"
                ));

        taskRepository.delete(task);

        return "Task deleted successfully!";
    }

    // CONVERT ENTITY TO RESPONSE
    private TaskResponse convertToResponse(Task task) {

        return new TaskResponse(
                task.getId(),
                task.getTitle(),
                task.getDescription(),
                task.getStatus(),
                task.getDueDate()
        );
    }
}
