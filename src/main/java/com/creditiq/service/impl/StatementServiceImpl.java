package com.creditiq.service.impl;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.Optional;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.creditiq.dto.BillingCycleDTO;
import com.creditiq.entity.CardStatement;
import com.creditiq.entity.CardTransaction;
import com.creditiq.entity.CreditCard;
import com.creditiq.enums.PaymentStatus;
import com.creditiq.enums.StatementStatus;
import com.creditiq.enums.TransactionType;
import com.creditiq.exception.StatementNotFoundException;
import com.creditiq.repository.CardStatementRepository;
import com.creditiq.service.BillingCycleService;
import com.creditiq.service.StatementService;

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
                statementRepository
                        .findByCreditCardCardIdAndBillingMonthAndBillingYearAndStatementStatus(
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
                    .billingPeriodStart(
                            billingCycle.getBillingPeriodStart())
                    .billingPeriodEnd(
                            billingCycle.getBillingPeriodEnd())
                    .statementGeneratedDate(
                            billingCycle.getStatementGeneratedDate())
                    .statementStatus(StatementStatus.OPEN)
                    .billedAmount(BigDecimal.ZERO)
                    .rewardEarned(BigDecimal.ZERO)
                    .minimumDue(BigDecimal.ZERO)
                    .amountPaid(BigDecimal.ZERO)
                    .paymentStatus(PaymentStatus.UNPAID)
                    .build();
        }

        /*
         * Update statement amount according to transaction type.
         *
         * PURCHASE / FEE / CASH_WITHDRAWAL
         *      -> increases the amount owed.
         *
         * REFUND / REVERSAL
         *      -> decreases the amount owed.
         *
         * PAYMENT
         *      -> handled separately through CardPayment /
         *         PaymentService and therefore does not modify
         *         billedAmount here.
         */
        switch (transaction.getTransactionType()) {

            case PURCHASE:
            case FEE:
            case CASH_WITHDRAWAL:

                statement.setBilledAmount(
                        statement.getBilledAmount()
                                .add(transaction.getAmount()));

                break;

            case REFUND:
            case REVERSAL:

                statement.setBilledAmount(
                        statement.getBilledAmount()
                                .subtract(transaction.getAmount()));

                break;

            case PAYMENT:
                /*
                 * Payments are handled by PaymentService.
                 */
                break;
        }

        /*
         * Prevent the statement amount from becoming negative.
         */
        if (statement.getBilledAmount()
                .compareTo(BigDecimal.ZERO) < 0) {

            statement.setBilledAmount(BigDecimal.ZERO);
        }

        /*
         * Recalculate payment status after the statement amount
         * has been updated.
         */
        if (statement.getAmountPaid()
                .compareTo(statement.getBilledAmount()) >= 0
                && statement.getBilledAmount()
                .compareTo(BigDecimal.ZERO) > 0) {

            statement.setPaymentStatus(PaymentStatus.PAID);

        } else if (statement.getAmountPaid()
                .compareTo(BigDecimal.ZERO) > 0) {

            statement.setPaymentStatus(
                    PaymentStatus.PARTIALLY_PAID);

        } else {

            statement.setPaymentStatus(PaymentStatus.UNPAID);
        }

        /*
         * Only eligible reward transactions contribute to the
         * statement's reward summary.
         */
        if (transaction.getRewardMonetaryValue() != null) {

            statement.setRewardEarned(
                    statement.getRewardEarned()
                            .add(transaction.getRewardMonetaryValue()));
        }

        /*
         * Minimum due = 5% of the current billed amount.
         */
        statement.setMinimumDue(
                statement.getBilledAmount()
                        .multiply(BigDecimal.valueOf(0.05))
                        .setScale(2, RoundingMode.HALF_UP));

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