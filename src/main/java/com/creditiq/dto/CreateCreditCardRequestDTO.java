package com.creditiq.dto;

import java.math.BigDecimal;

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
public class CreateCreditCardRequestDTO {

    // ==========================
    // Basic Information
    // ==========================

    private String bankName;

    private String cardName;

    private Long userId;

    private Long rewardProgramId;

    private RewardProfile rewardProfile;


    // ==========================
    // Credit Details
    // ==========================

    private BigDecimal totalLimit;


    // ==========================
    // Billing Cycle
    // ==========================

    private Integer statementDate;

    private Integer dueDate;


    // ==========================
    // Annual Fee Details
    // ==========================

    private BigDecimal annualFee;

    private BigDecimal feeWaiverTarget;
}