package com.creditiq.mapper;

import org.springframework.stereotype.Component;

import com.creditiq.dto.StatementResponseDTO;
import com.creditiq.entity.CardStatement;

@Component
public class StatementMapper {

    public StatementResponseDTO toResponseDTO(CardStatement statement) {

        return StatementResponseDTO.builder()
                .statementId(statement.getStatementId())
                .cardId(statement.getCreditCard().getCardId())
                .statementStatus(statement.getStatementStatus())
                .statementDate(statement.getStatementDate())
                .dueDate(statement.getDueDate())
                .billingMonth(statement.getBillingMonth())
                .billingYear(statement.getBillingYear())
                .billedAmount(statement.getBilledAmount())
                .minimumDue(statement.getMinimumDue())
                .amountPaid(statement.getAmountPaid())
                .paymentStatus(statement.getPaymentStatus())
                .paymentDate(statement.getPaymentDate())
                .rewardEarned(statement.getRewardEarned())
                .billingPeriodStart(statement.getBillingPeriodStart())
                .billingPeriodEnd(statement.getBillingPeriodEnd())
                .statementGeneratedDate(statement.getStatementGeneratedDate())
                .statementCloseDate(statement.getStatementCloseDate())
                .build();
    }
}