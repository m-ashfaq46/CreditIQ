package com.creditiq.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserRegistrationRequestDTO {

    // ==========================
    // Personal Information
    // ==========================

    private String fullName;

    private String email;

    // ==========================
    // Authentication
    // ==========================

    private String password;

    private String confirmPassword;

}