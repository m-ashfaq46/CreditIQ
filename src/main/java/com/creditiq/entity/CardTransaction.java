package com.creditiq.entity;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

import org.hibernate.annotations.CreationTimestamp;

import com.creditiq.enums.RewardMode;
import com.creditiq.enums.TransactionCategory;
import com.creditiq.enums.TransactionType;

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
@Table(name = "card_transaction")
public class CardTransaction {

    // ==========================
    // Primary Key
    // ==========================

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "transaction_id")
    private Long transactionId;


    // ==========================
    // Relationships
    // ==========================

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "card_id", nullable = false)
    private CreditCard creditCard;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "statement_id", nullable = true)
    private CardStatement cardStatement;


    // ==========================
    // Business Fields
    // ==========================

    @Column(name = "transaction_date", nullable = false)
    private LocalDate transactionDate;

    @Column(name = "merchant_name", nullable = false, length = 100)
    private String merchantName;

    @Enumerated(EnumType.STRING)
    @Column(name = "category", nullable = false)
    private TransactionCategory category;

    @Column(
            name = "amount",
            nullable = false,
            precision = 12,
            scale = 2)
    private BigDecimal amount;

    @Enumerated(EnumType.STRING)
    @Column(name = "transaction_type", nullable = false)
    private TransactionType transactionType;


    // ==========================
    // Reward Details
    // ==========================

    @Column(
            name = "reward_quantity",
            precision = 12,
            scale = 2)
    private BigDecimal rewardQuantity;

    @Column(
            name = "reward_monetary_value",
            precision = 12,
            scale = 2)
    private BigDecimal rewardMonetaryValue;

    @Enumerated(EnumType.STRING)
    @Column(
            name = "reward_mode",
            length = 30)
    private RewardMode rewardMode;

    @Column(name = "is_reward_eligible")
    private Boolean rewardEligible;


    // ==========================
    // Other Details
    // ==========================

    @Column(name = "remarks", length = 255)
    private String remarks;


    // ==========================
    // Audit Field
    // ==========================

    @CreationTimestamp
    @Column(
            name = "created_at",
            updatable = false)
    private LocalDateTime createdAt;

}