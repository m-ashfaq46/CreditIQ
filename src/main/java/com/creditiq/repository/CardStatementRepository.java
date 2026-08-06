package com.creditiq.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.creditiq.entity.CardStatement;
import com.creditiq.enums.StatementStatus;

public interface CardStatementRepository
        extends JpaRepository<CardStatement, Long> {

    Optional<CardStatement> findByCreditCardCardIdAndBillingMonthAndBillingYearAndStatementStatus(
            Long cardId,
            Integer billingMonth,
            Integer billingYear,
            StatementStatus statementStatus);

    long countByStatementStatus(StatementStatus statementStatus);

}