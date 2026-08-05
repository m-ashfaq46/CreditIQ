package com.creditiq.dto;

import java.time.LocalDateTime;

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
public class UserResponseDTO {

    // ==========================
    // User Information
    // ==========================

    private Long userId;

    private String fullName;

    private String email;

    // ==========================
    // Account Information
    // ==========================

    private Boolean isActive;

    // ==========================
    // Audit Fields
    // ==========================

    private LocalDateTime createdAt;

}