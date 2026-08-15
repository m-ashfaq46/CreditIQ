package com.creditiq.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.creditiq.enums.RewardMode;
import com.creditiq.enums.RewardProfile;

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
public class CreditCardResponseDTO {

    // ==========================
    // Card Information
    // ==========================

    private Long cardId;

    private String bankName;

    private String cardName;


    // ==========================
    // Reward Configuration
    // ==========================

    private RewardProfile rewardProfile;

    private RewardMode rewardMode;


    // ==========================
    // Credit Details
    // ==========================

    private BigDecimal totalLimit;

    private BigDecimal availableLimit;


    // ==========================
    // Reward Details
    // ==========================

    private Integer rewardQuantityBalance;

    private BigDecimal rewardValueBalance;


    // ==========================
    // Billing Details
    // ==========================

    private Integer statementDate;

    private Integer dueDate;


    // ==========================
    // Audit Field
    // ==========================

    private LocalDateTime createdAt;

}