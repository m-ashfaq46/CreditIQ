package com.creditiq.service.impl;

import org.springframework.stereotype.Service;

import com.creditiq.repository.UserRepository;
import com.creditiq.service.UserService;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    public UserServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }
}