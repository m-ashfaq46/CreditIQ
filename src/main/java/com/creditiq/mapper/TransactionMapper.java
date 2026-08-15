package com.creditiq.mapper;

import org.springframework.stereotype.Component;

import com.creditiq.dto.CreateTransactionRequestDTO;
import com.creditiq.dto.TransactionResponseDTO;
import com.creditiq.entity.CardTransaction;

@Component
public class TransactionMapper {

    public CardTransaction toEntity(
            CreateTransactionRequestDTO request) {

        return CardTransaction.builder()
                .transactionDate(
                        request.getTransactionDate())
                .merchantName(
                        request.getMerchantName())
                .amount(
                        request.getAmount())
                .transactionType(
                        request.getTransactionType())
                .category(
                        request.getCategory())
                .remarks(
                        request.getRemarks())
                .build();
    }


    public TransactionResponseDTO toResponseDTO(
            CardTransaction transaction) {

        return TransactionResponseDTO.builder()

                // ==========================
                // Transaction Information
                // ==========================

                .transactionId(
                        transaction.getTransactionId())

                .cardId(
                        transaction
                                .getCreditCard()
                                .getCardId())

                .transactionDate(
                        transaction.getTransactionDate())

                .merchantName(
                        transaction.getMerchantName())

                .amount(
                        transaction.getAmount())

                .transactionType(
                        transaction.getTransactionType())

                .category(
                        transaction.getCategory())


                // ==========================
                // Reward Information
                // ==========================

                .rewardMode(
                        transaction
                                .getCreditCard()
                                .getRewardProgram() != null
                                ? transaction
                                .getCreditCard()
                                .getRewardProgram()
                                .getRewardMode()
                                : null)

                .rewardQuantity(
                        transaction.getRewardQuantity())

                .rewardMonetaryValue(
                        transaction
                                .getRewardMonetaryValue())

                .rewardEligible(
                        transaction.getRewardEligible())


                // ==========================
                // Other Details
                // ==========================

                .remarks(
                        transaction.getRemarks())

                .createdAt(
                        transaction.getCreatedAt())

                .build();
    }
}