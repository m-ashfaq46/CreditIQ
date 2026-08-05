package com.creditiq.mapper;

import org.springframework.stereotype.Component;

import com.creditiq.dto.UserRegistrationRequestDTO;
import com.creditiq.dto.UserResponseDTO;
import com.creditiq.entity.User;

@Component
public class UserMapper {

    public User toEntity(UserRegistrationRequestDTO request) {

        return User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .passwordHash(request.getPassword())
                .isActive(true)
                .build();
    }

    public UserResponseDTO toResponseDTO(User user) {

        return UserResponseDTO.builder()
                .userId(user.getUserId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .isActive(user.getIsActive())
                .createdAt(user.getCreatedAt())
                .build();
    }
}