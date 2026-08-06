package com.creditiq.dto;

import java.time.LocalDate;

import lombok.Builder;
import lombok.Getter;

@Builder
@Getter
public class BillingCycleDTO {

    private Integer billingMonth;

    private Integer billingYear;

    private LocalDate billingPeriodStart;

    private LocalDate billingPeriodEnd;

    private LocalDate statementGeneratedDate;

}