package com.creditiq.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class PaymentResponseDTO {

    private Long paymentId;

    private Long statementId;

    private BigDecimal paymentAmount;

    private LocalDate paymentDate;

    private String remarks;

}