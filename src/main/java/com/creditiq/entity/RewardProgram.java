package com.creditiq.entity;

import java.time.LocalDateTime;

import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import com.creditiq.enums.RewardCalculationType;
import com.creditiq.enums.RewardMode;
import com.creditiq.enums.RewardRoundingType;

import jakarta.persistence.*;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder

@Entity
@Table(name = "reward_program")
public class RewardProgram {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "program_id")
    private Long programId;

    @Column(name = "program_name", nullable = false)
    private String programName;

    @Column(name = "program_version", nullable = false)
    private String programVersion;

    @Enumerated(EnumType.STRING)
    @Column(name = "reward_mode", nullable = false)
    private RewardMode rewardMode;

    @Enumerated(EnumType.STRING)
    @Column(name = "calculation_type", nullable = false)
    private RewardCalculationType calculationType;

    @Enumerated(EnumType.STRING)
    @Column(name = "rounding_type", nullable = false)
    private RewardRoundingType roundingType;

    @Column(name = "is_active")
    private Boolean isActive;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}