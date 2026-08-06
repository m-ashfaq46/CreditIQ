package com.creditiq.service;

import java.time.LocalDate;

import com.creditiq.dto.BillingCycleDTO;

public interface BillingCycleService {

    BillingCycleDTO calculateBillingCycle(
            Integer statementDay,
            LocalDate transactionDate);

}