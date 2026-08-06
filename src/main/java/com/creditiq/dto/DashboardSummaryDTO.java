package com.creditiq.dto;

import java.math.BigDecimal;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class DashboardSummaryDTO {

    private Integer totalCards;

    private BigDecimal totalCreditLimit;

    private BigDecimal availableCreditLimit;

    private BigDecimal totalCurrentSpend;

    private Integer totalRewardQuantity;

    private BigDecimal totalRewardValue;

    private BigDecimal totalOutstanding;

    private BigDecimal totalUnbilled;

    private Integer activeStatements;

}