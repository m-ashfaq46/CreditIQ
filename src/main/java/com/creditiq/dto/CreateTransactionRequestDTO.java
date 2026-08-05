package com.creditiq.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import com.creditiq.enums.TransactionCategory;
import com.creditiq.enums.TransactionType;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateTransactionRequestDTO {

    @NotNull(message = "Card ID is required.")
    private Long cardId;

    @NotNull(message = "Transaction date is required.")
    private LocalDate transactionDate;

    @NotBlank(message = "Merchant name is required.")
    private String merchantName;

    @NotNull(message = "Amount is required.")
    @DecimalMin(value = "0.01", message = "Amount must be greater than zero.")
    private BigDecimal amount;

    @NotNull(message = "Transaction type is required.")
    private TransactionType transactionType;

    @NotNull(message = "Transaction category is required.")
    private TransactionCategory category;

    private String remarks;
}