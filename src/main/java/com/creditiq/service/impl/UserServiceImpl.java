package com.creditiq.service.impl;

import org.springframework.stereotype.Service;

import com.creditiq.dto.UserRegistrationRequestDTO;
import com.creditiq.dto.UserResponseDTO;
import com.creditiq.entity.User;
import com.creditiq.mapper.UserMapper;
import com.creditiq.repository.UserRepository;
import com.creditiq.service.UserService;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;

    public UserServiceImpl(UserRepository userRepository,
                           UserMapper userMapper) {

        this.userRepository = userRepository;
        this.userMapper = userMapper;
    }

    @Override
    public UserResponseDTO registerUser(UserRegistrationRequestDTO request) {

        // Password confirmation validation
        if (!request.getPassword().equals(request.getConfirmPassword())) {
            throw new RuntimeException("Passwords do not match.");
        }

        // Password length validation
        if (request.getPassword().length() < 8) {
            throw new RuntimeException("Password must contain at least 8 characters.");
        }

        // Email uniqueness validation
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email is already registered.");
        }

        User user = userMapper.toEntity(request);

        User savedUser = userRepository.save(user);

        return userMapper.toResponseDTO(savedUser);
    }
}