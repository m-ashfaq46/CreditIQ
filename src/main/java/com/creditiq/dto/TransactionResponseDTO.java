package com.creditiq.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

import com.creditiq.enums.TransactionCategory;
import com.creditiq.enums.TransactionType;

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
public class TransactionResponseDTO {

    private Long transactionId;

    private Long cardId;

    private LocalDate transactionDate;

    private String merchantName;

    private BigDecimal amount;

    private TransactionType transactionType;

    private TransactionCategory category;

    private BigDecimal rewardQuantity;

    private BigDecimal rewardMonetaryValue;

    private Boolean rewardEligible;

    private String remarks;

    private LocalDateTime createdAt;

}