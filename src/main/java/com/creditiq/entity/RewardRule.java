package com.creditiq.entity;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import com.creditiq.enums.CalculationType;
import com.creditiq.enums.EligibleSpendMode;
import com.creditiq.enums.RewardProfileScope;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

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

@Entity
@Table(name = "reward_rule")
public class RewardRule {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "rule_id")
    private Long ruleId;


    // ==========================
    // Reward Program
    // ==========================

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(
            name = "program_id",
            nullable = false)
    private RewardProgram rewardProgram;


    // ==========================
    // Reward Profile Scope
    // ==========================

    @Enumerated(EnumType.STRING)
    @Column(
            name = "reward_profile_scope",
            length = 20)
    private RewardProfileScope rewardProfileScope;


    // ==========================
    // Rule Matching
    // ==========================

    @Column(name = "merchant_pattern")
    private String merchantPattern;

    @Column(name = "category")
    private String category;


    // ==========================
    // Calculation
    // ==========================

    @Enumerated(EnumType.STRING)
    @Column(
            name = "calculation_type",
            nullable = false)
    private CalculationType calculationType;

    @Column(
            name = "reward_rate",
            precision = 8,
            scale = 2)
    private BigDecimal rewardRate;

    @Column(
            name = "spend_unit",
            precision = 10,
            scale = 2)
    private BigDecimal spendUnit;


    // ==========================
    // Eligibility
    // ==========================

    @Enumerated(EnumType.STRING)
    @Column(
            name = "eligible_spend_mode",
            nullable = false)
    private EligibleSpendMode eligibleSpendMode;

    @Column(
            name = "minimum_spend",
            precision = 10,
            scale = 2)
    private BigDecimal minimumSpend;


    // ==========================
    // Reward Value
    // ==========================

    @Column(
            name = "reward_value",
            precision = 10,
            scale = 2)
    private BigDecimal rewardValue;

    @Column(
            name = "maximum_reward",
            precision = 10,
            scale = 2)
    private BigDecimal maximumReward;


    // ==========================
    // Priority / Status
    // ==========================

    @Column(name = "priority")
    private Integer priority;

    @Column(name = "is_active")
    private Boolean isActive;


    // ==========================
    // Audit Fields
    // ==========================

    @CreationTimestamp
    @Column(
            name = "created_at",
            updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

}