package com.creditiq.service.impl;

import org.springframework.stereotype.Service;

import com.creditiq.entity.CardStatement;
import com.creditiq.entity.CardTransaction;
import com.creditiq.repository.CardStatementRepository;
import com.creditiq.service.StatementService;

import java.math.BigDecimal;
import java.util.Optional;

import com.creditiq.enums.StatementStatus;

import com.creditiq.entity.CreditCard;
import com.creditiq.enums.PaymentStatus;

import java.time.LocalDate;

import com.creditiq.dto.BillingCycleDTO;
import com.creditiq.service.BillingCycleService;

import com.creditiq.exception.StatementNotFoundException;

import org.springframework.transaction.annotation.Transactional;

@Service
public class StatementServiceImpl implements StatementService {

    private final CardStatementRepository statementRepository;

    private final BillingCycleService billingCycleService;

    public StatementServiceImpl(
            CardStatementRepository statementRepository,
            BillingCycleService billingCycleService) {

        this.statementRepository = statementRepository;
        this.billingCycleService = billingCycleService;
    }

    @Override
    @Transactional
    public CardStatement updateStatement(
            CardTransaction transaction) {

        CreditCard creditCard = transaction.getCreditCard();
        BillingCycleDTO billingCycle =
                billingCycleService.calculateBillingCycle(
                        creditCard.getStatementDate(),
                        transaction.getTransactionDate());

        Optional<CardStatement> existingStatement =
                statementRepository.findByCreditCardCardIdAndBillingMonthAndBillingYearAndStatementStatus(
                        creditCard.getCardId(),
                        billingCycle.getBillingMonth(),
                        billingCycle.getBillingYear(),
                        StatementStatus.OPEN);

        CardStatement statement;

        if (existingStatement.isPresent()) {

            statement = existingStatement.get();



        } else {

            statement = CardStatement.builder()
                    .creditCard(creditCard)
                    .statementDate(creditCard.getStatementDate())
                    .dueDate(creditCard.getDueDate())
                    .billingMonth(billingCycle.getBillingMonth())
                    .billingYear(billingCycle.getBillingYear())
                    .billingPeriodStart(billingCycle.getBillingPeriodStart())
                    .billingPeriodEnd(billingCycle.getBillingPeriodEnd())
                    .statementGeneratedDate(billingCycle.getStatementGeneratedDate())
                    .statementStatus(StatementStatus.OPEN)
                    .billedAmount(BigDecimal.ZERO)
                    .rewardEarned(BigDecimal.ZERO)
                    .minimumDue(BigDecimal.ZERO)
                    .amountPaid(BigDecimal.ZERO)
                    .paymentStatus(PaymentStatus.UNPAID)
                    .build();

        }

        statement.setBilledAmount(
                statement.getBilledAmount()
                        .add(transaction.getAmount()));

        if (statement.getAmountPaid()
                .compareTo(statement.getBilledAmount()) >= 0) {

            statement.setPaymentStatus(PaymentStatus.PAID);

        } else if (statement.getAmountPaid()
                .compareTo(BigDecimal.ZERO) > 0) {

            statement.setPaymentStatus(PaymentStatus.PARTIALLY_PAID);

        } else {

            statement.setPaymentStatus(PaymentStatus.UNPAID);
        }

        statement.setRewardEarned(
                statement.getRewardEarned()
                        .add(transaction.getRewardMonetaryValue()));

        statement.setMinimumDue(
                statement.getBilledAmount()
                        .multiply(BigDecimal.valueOf(0.05))
                        .setScale(2, java.math.RoundingMode.HALF_UP));

        return statementRepository.save(statement);

    }

    @Override
    @Transactional
    public CardStatement closeStatement(Long statementId) {

        CardStatement statement =
                statementRepository.findById(statementId)
                        .orElseThrow(() ->
                                new StatementNotFoundException(statementId));

        statement.setStatementStatus(StatementStatus.CLOSED);

        statement.setStatementCloseDate(LocalDate.now());

        return statementRepository.save(statement);
    }

}