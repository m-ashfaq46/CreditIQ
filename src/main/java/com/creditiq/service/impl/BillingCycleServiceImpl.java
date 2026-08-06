package com.creditiq.service.impl;

import java.time.LocalDate;

import org.springframework.stereotype.Service;

import com.creditiq.dto.BillingCycleDTO;
import com.creditiq.service.BillingCycleService;

@Service
public class BillingCycleServiceImpl implements BillingCycleService {

    @Override
    public BillingCycleDTO calculateBillingCycle(
            Integer statementDay,
            LocalDate transactionDate) {

        LocalDate billingPeriodStart;
        LocalDate billingPeriodEnd;

        if (statementDay == 1) {

            billingPeriodStart = transactionDate.withDayOfMonth(1);

            billingPeriodEnd = transactionDate.withDayOfMonth(
                    transactionDate.lengthOfMonth());

        } else {

            if (transactionDate.getDayOfMonth() > statementDay) {

                billingPeriodStart = transactionDate
                        .withDayOfMonth(statementDay + 1);

                billingPeriodEnd = transactionDate
                        .plusMonths(1)
                        .withDayOfMonth(statementDay);

            } else {

                billingPeriodStart = transactionDate
                        .minusMonths(1)
                        .withDayOfMonth(statementDay + 1);

                billingPeriodEnd = transactionDate
                        .withDayOfMonth(statementDay);
            }

        }

        return BillingCycleDTO.builder()
                .billingMonth(billingPeriodEnd.getMonthValue())
                .billingYear(billingPeriodEnd.getYear())
                .billingPeriodStart(billingPeriodStart)
                .billingPeriodEnd(billingPeriodEnd)
                .statementGeneratedDate(billingPeriodEnd)
                .build();

    }

}