package com.creditiq.service;

import com.creditiq.dto.UserRegistrationRequestDTO;
import com.creditiq.dto.UserResponseDTO;

public interface UserService {

    UserResponseDTO registerUser(UserRegistrationRequestDTO request);

}