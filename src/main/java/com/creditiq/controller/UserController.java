package com.creditiq.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.creditiq.dto.UserRegistrationRequestDTO;
import com.creditiq.dto.UserResponseDTO;
import com.creditiq.service.UserService;

@RestController
@RequestMapping("/api/v1/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public ResponseEntity<UserResponseDTO> registerUser(
            @RequestBody UserRegistrationRequestDTO request) {

        UserResponseDTO response = userService.registerUser(request);

        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

}