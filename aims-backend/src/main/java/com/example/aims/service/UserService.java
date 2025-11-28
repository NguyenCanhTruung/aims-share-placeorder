package com.example.aims.service;

import com.example.aims.entity.User;
import com.example.aims.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserService {
    
    private final UserRepository userRepository;
    
    /**
     * Authenticate user with username and password
     * @param username User's username
     * @param password User's password (plain text)
     * @return User if credentials are valid, empty otherwise
     */
    public Optional<User> authenticate(String username, String password) {
        Optional<User> user = userRepository.findByUsername(username);
        
        if (user.isPresent()) {
            // Simple password comparison (plain text)
            // In production, use BCrypt: passwordEncoder.matches(password, user.get().getPassword())
            if (user.get().getPassword().equals(password)) {
                return user;
            }
        }
        
        return Optional.empty();
    }
    
    /**
     * Create new user
     * @param user User entity
     * @return Saved user
     */
    public User createUser(User user) {
        if (userRepository.existsByUsername(user.getUsername())) {
            throw new IllegalArgumentException("Username already exists");
        }
        return userRepository.save(user);
    }
    
    /**
     * Check if user is admin
     * @param userId User ID
     * @return true if admin, false otherwise
     */
    public boolean isAdmin(Long userId) {
        return userRepository.findById(userId)
                .map(user -> "ADMIN".equals(user.getRole()))
                .orElse(false);
    }
}
