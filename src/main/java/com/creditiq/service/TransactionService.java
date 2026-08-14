package com.creditiq.service;

import java.util.List;

import com.creditiq.dto.CreateTransactionRequestDTO;
import com.creditiq.dto.TransactionResponseDTO;

public interface TransactionService {

    TransactionResponseDTO createTransaction(
            CreateTransactionRequestDTO request);

    List<TransactionResponseDTO> getTransactionsByCardId(
            Long cardId);

    List<TransactionResponseDTO> getTransactionsByStatementId(
            Long statementId);
}