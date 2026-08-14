package com.creditiq.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.creditiq.dto.CreateTransactionRequestDTO;
import com.creditiq.dto.TransactionResponseDTO;
import com.creditiq.service.TransactionService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/transactions")
public class TransactionController {

    private final TransactionService transactionService;

    public TransactionController(
            TransactionService transactionService) {

        this.transactionService = transactionService;
    }

    @PostMapping
    public ResponseEntity<TransactionResponseDTO> createTransaction(
            @Valid @RequestBody CreateTransactionRequestDTO request) {

        TransactionResponseDTO response =
                transactionService.createTransaction(request);

        return new ResponseEntity<>(
                response,
                HttpStatus.CREATED);
    }

    @GetMapping("/card/{cardId}")
    public ResponseEntity<List<TransactionResponseDTO>>
    getTransactionsByCardId(
            @PathVariable Long cardId) {

        return ResponseEntity.ok(
                transactionService
                        .getTransactionsByCardId(cardId));
    }

    @GetMapping("/statement/{statementId}")
    public ResponseEntity<List<TransactionResponseDTO>>
    getTransactionsByStatementId(
            @PathVariable Long statementId) {

        return ResponseEntity.ok(
                transactionService
                        .getTransactionsByStatementId(
                                statementId));
    }
}