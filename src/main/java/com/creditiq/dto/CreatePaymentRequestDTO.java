package com.creditiq.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreatePaymentRequestDTO {

    private Long statementId;

    private BigDecimal paymentAmount;

    private LocalDate paymentDate;

    private String remarks;

}