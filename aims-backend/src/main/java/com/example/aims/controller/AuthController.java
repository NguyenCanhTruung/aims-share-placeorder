package com.example.aims.controller;

import com.example.aims.dto.LoginRequestDTO;
import com.example.aims.dto.LoginResponseDTO;
import com.example.aims.entity.User;
import com.example.aims.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthController {
    
    private final UserService userService;
    
    /**
     * Login endpoint
     * POST /api/v1/auth/login
     */
    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequestDTO request) {
        Optional<User> user = userService.authenticate(request.getUsername(), request.getPassword());
        
        if (user.isPresent()) {
            User authenticatedUser = user.get();
            LoginResponseDTO response = new LoginResponseDTO(
                    authenticatedUser.getId(),
                    authenticatedUser.getUsername(),
                    authenticatedUser.getRole(),
                    "Login successful"
            );
            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Invalid username or password");
        }
    }
}
