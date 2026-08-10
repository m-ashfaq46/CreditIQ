package com.creditiq.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import com.creditiq.enums.PaymentStatus;
import com.creditiq.enums.StatementStatus;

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
public class StatementResponseDTO {

    private Long statementId;

    private Long cardId;

    private StatementStatus statementStatus;

    private Integer statementDate;

    private Integer dueDate;

    private Integer billingMonth;

    private Integer billingYear;

    private BigDecimal billedAmount;

    private BigDecimal minimumDue;

    private BigDecimal amountPaid;

    private PaymentStatus paymentStatus;

    private LocalDate paymentDate;

    private BigDecimal rewardEarned;

    private LocalDate billingPeriodStart;

    private LocalDate billingPeriodEnd;

    private LocalDate statementGeneratedDate;

    private LocalDate statementCloseDate;
}