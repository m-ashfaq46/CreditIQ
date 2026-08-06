package com.creditiq.service.impl;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.stereotype.Service;

import com.creditiq.dto.DashboardSummaryDTO;
import com.creditiq.entity.CardStatement;
import com.creditiq.entity.CreditCard;
import com.creditiq.enums.StatementStatus;
import com.creditiq.repository.CardStatementRepository;
import com.creditiq.repository.CreditCardRepository;
import com.creditiq.service.DashboardService;

@Service
public class DashboardServiceImpl implements DashboardService {

    private final CreditCardRepository creditCardRepository;

    private final CardStatementRepository statementRepository;

    public DashboardServiceImpl(
            CreditCardRepository creditCardRepository,
            CardStatementRepository statementRepository) {

        this.creditCardRepository = creditCardRepository;
        this.statementRepository = statementRepository;
    }

    @Override
    public DashboardSummaryDTO getDashboardSummary() {

        List<CreditCard> cards = creditCardRepository.findAll();

        BigDecimal totalLimit = BigDecimal.ZERO;
        BigDecimal availableLimit = BigDecimal.ZERO;
        BigDecimal currentSpend = BigDecimal.ZERO;
        BigDecimal rewardValue = BigDecimal.ZERO;
        Integer rewardQuantity = 0;
        BigDecimal unbilled = BigDecimal.ZERO;

        for (CreditCard card : cards) {

            totalLimit = totalLimit.add(card.getTotalLimit());

            availableLimit = availableLimit.add(card.getAvailableLimit());

            currentSpend = currentSpend.add(card.getCurrentSpend());

            rewardValue = rewardValue.add(card.getRewardValueBalance());

            rewardQuantity += card.getRewardQuantityBalance();

            unbilled = unbilled.add(card.getUnbilledAmount());
        }

        List<CardStatement> statements = statementRepository.findAll();

        BigDecimal outstanding = BigDecimal.ZERO;

        for (CardStatement statement : statements) {

            outstanding = outstanding.add(
                    statement.getBilledAmount()
                            .subtract(statement.getAmountPaid()));
        }

        return DashboardSummaryDTO.builder()
                .totalCards(cards.size())
                .totalCreditLimit(totalLimit)
                .availableCreditLimit(availableLimit)
                .totalCurrentSpend(currentSpend)
                .totalRewardQuantity(rewardQuantity)
                .totalRewardValue(rewardValue)
                .totalOutstanding(outstanding)
                .totalUnbilled(unbilled)
                .activeStatements(
                        (int) statementRepository.countByStatementStatus(
                                StatementStatus.OPEN))
                .build();
    }

}