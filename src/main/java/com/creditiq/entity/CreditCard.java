package com.creditiq.entity;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import com.creditiq.enums.RewardProfile;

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
@Table(name = "credit_card")
public class CreditCard {

    // ==========================
    // Primary Key
    // ==========================

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "card_id")
    private Long cardId;


    // ==========================
    // Relationships
    // ==========================

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "reward_program_id")
    private RewardProgram rewardProgram;


    // ==========================
    // Reward Profile
    // ==========================

    @Enumerated(EnumType.STRING)
    @Column(name = "reward_profile", length = 20)
    private RewardProfile rewardProfile;


    // ==========================
    // Business Fields
    // ==========================

    @Column(name = "bank_name", nullable = false, length = 100)
    private String bankName;

    @Column(name = "card_name", nullable = false, length = 100)
    private String cardName;

    @Column(
            name = "total_limit",
            nullable = false,
            precision = 12,
            scale = 2)
    private BigDecimal totalLimit;

    @Column(
            name = "unbilled_amount",
            nullable = false,
            precision = 12,
            scale = 2)
    private BigDecimal unbilledAmount;

    @Column(
            name = "available_limit",
            nullable = false,
            precision = 12,
            scale = 2)
    private BigDecimal availableLimit;

    @Column(name = "statement_date", nullable = false)
    private Integer statementDate;

    @Column(name = "due_date", nullable = false)
    private Integer dueDate;

    @Column(
            name = "annual_fee",
            precision = 10,
            scale = 2)
    private BigDecimal annualFee;

    @Column(
            name = "fee_waiver_target",
            precision = 12,
            scale = 2)
    private BigDecimal feeWaiverTarget;

    @Column(
            name = "current_spend",
            precision = 12,
            scale = 2)
    private BigDecimal currentSpend;

    @Column(name = "reward_quantity_balance")
    private Integer rewardQuantityBalance;

    @Column(
            name = "reward_value_balance",
            precision = 12,
            scale = 2)
    private BigDecimal rewardValueBalance;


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