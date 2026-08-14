package com.creditiq.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.creditiq.entity.CardTransaction;

@Repository
public interface CardTransactionRepository
        extends JpaRepository<CardTransaction, Long> {

    List<CardTransaction> findByCreditCardCardId(
            Long cardId);

    List<CardTransaction> findByCardStatementStatementId(
            Long statementId);
}