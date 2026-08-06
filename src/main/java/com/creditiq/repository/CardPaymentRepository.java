package com.creditiq.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.creditiq.entity.CardPayment;

public interface CardPaymentRepository
        extends JpaRepository<CardPayment, Long> {

    List<CardPayment> findByStatementStatementId(
            Long statementId);

    List<CardPayment> findByCreditCardCardId(
            Long cardId);

}