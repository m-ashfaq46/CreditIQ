package com.creditiq.mapper;

import java.math.BigDecimal;

import org.springframework.stereotype.Component;

import com.creditiq.dto.CreateCreditCardRequestDTO;
import com.creditiq.dto.CreditCardResponseDTO;
import com.creditiq.entity.CreditCard;

@Component
public class CreditCardMapper {

    public CreditCard toEntity(
            CreateCreditCardRequestDTO request) {

        return CreditCard.builder()
                .bankName(request.getBankName())
                .cardName(request.getCardName())
                .rewardProfile(request.getRewardProfile())
                .totalLimit(request.getTotalLimit())
                .availableLimit(request.getTotalLimit())
                .unbilledAmount(BigDecimal.ZERO)
                .statementDate(request.getStatementDate())
                .dueDate(request.getDueDate())
                .annualFee(request.getAnnualFee())
                .feeWaiverTarget(request.getFeeWaiverTarget())
                .currentSpend(BigDecimal.ZERO)
                .rewardQuantityBalance(0)
                .rewardValueBalance(BigDecimal.ZERO)
                .build();
    }


    public CreditCardResponseDTO toResponseDTO(
            CreditCard creditCard) {

        return CreditCardResponseDTO.builder()

                // ==========================
                // Card Information
                // ==========================

                .cardId(
                        creditCard.getCardId())

                .bankName(
                        creditCard.getBankName())

                .cardName(
                        creditCard.getCardName())


                // ==========================
                // Reward Configuration
                // ==========================

                .rewardProfile(
                        creditCard.getRewardProfile())

                .rewardMode(
                        creditCard.getRewardProgram() != null
                                ? creditCard
                                .getRewardProgram()
                                .getRewardMode()
                                : null)


                // ==========================
                // Credit Details
                // ==========================

                .totalLimit(
                        creditCard.getTotalLimit())

                .availableLimit(
                        creditCard.getAvailableLimit())


                // ==========================
                // Reward Details
                // ==========================

                .rewardQuantityBalance(
                        creditCard
                                .getRewardQuantityBalance())

                .rewardValueBalance(
                        creditCard
                                .getRewardValueBalance())


                // ==========================
                // Billing Details
                // ==========================

                .statementDate(
                        creditCard.getStatementDate())

                .dueDate(
                        creditCard.getDueDate())


                // ==========================
                // Audit Field
                // ==========================

                .createdAt(
                        creditCard.getCreatedAt())

                .build();
    }
}