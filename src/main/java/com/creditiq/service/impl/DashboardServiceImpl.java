package com.creditiq.service.impl;

import java.math.BigDecimal;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.creditiq.dto.DashboardSummaryDTO;
import com.creditiq.dto.RewardBalanceDTO;
import com.creditiq.entity.CardStatement;
import com.creditiq.entity.CreditCard;
import com.creditiq.enums.RewardMode;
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

        List<CreditCard> cards =
                creditCardRepository.findAll();


        // =========================================
        // Portfolio Totals
        // =========================================

        BigDecimal totalLimit =
                BigDecimal.ZERO;

        BigDecimal availableLimit =
                BigDecimal.ZERO;

        BigDecimal currentSpend =
                BigDecimal.ZERO;

        BigDecimal rewardValue =
                BigDecimal.ZERO;

        Integer rewardQuantity =
                0;

        BigDecimal unbilled =
                BigDecimal.ZERO;


        // =========================================
        // Reward Balance by Reward Mode
        // =========================================

        Map<RewardMode, BigDecimal> rewardQuantities =
                new EnumMap<>(RewardMode.class);

        Map<RewardMode, BigDecimal> rewardValues =
                new EnumMap<>(RewardMode.class);


        // =========================================
        // Process Credit Cards
        // =========================================

        for (CreditCard card : cards) {

            totalLimit =
                    totalLimit.add(
                            card.getTotalLimit());

            availableLimit =
                    availableLimit.add(
                            card.getAvailableLimit());

            currentSpend =
                    currentSpend.add(
                            card.getCurrentSpend());

            rewardValue =
                    rewardValue.add(
                            card.getRewardValueBalance());

            rewardQuantity +=
                    card.getRewardQuantityBalance();

            unbilled =
                    unbilled.add(
                            card.getUnbilledAmount());


            // =====================================
            // Group Rewards by Reward Mode
            // =====================================

            RewardMode rewardMode =
                    card.getRewardProgram()
                            .getRewardMode();

            rewardQuantities.merge(
                    rewardMode,
                    BigDecimal.valueOf(
                            card.getRewardQuantityBalance()),
                    BigDecimal::add);

            rewardValues.merge(
                    rewardMode,
                    card.getRewardValueBalance(),
                    BigDecimal::add);
        }


        // =========================================
        // Build Reward Balance Map
        // =========================================

        Map<RewardMode, RewardBalanceDTO> rewardBalances =
                new EnumMap<>(RewardMode.class);

        for (RewardMode rewardMode : RewardMode.values()) {

            BigDecimal quantity =
                    rewardQuantities.getOrDefault(
                            rewardMode,
                            BigDecimal.ZERO);

            BigDecimal monetaryValue =
                    rewardValues.getOrDefault(
                            rewardMode,
                            BigDecimal.ZERO);

            rewardBalances.put(
                    rewardMode,
                    RewardBalanceDTO.builder()
                            .quantity(quantity)
                            .monetaryValue(monetaryValue)
                            .build());
        }


        // =========================================
        // Calculate Outstanding
        // =========================================

        List<CardStatement> statements =
                statementRepository.findAll();

        BigDecimal outstanding =
                BigDecimal.ZERO;

        for (CardStatement statement : statements) {

            outstanding =
                    outstanding.add(
                            statement.getBilledAmount()
                                    .subtract(
                                            statement.getAmountPaid()));
        }


        // =========================================
        // Return Dashboard Summary
        // =========================================

        return DashboardSummaryDTO.builder()

                .totalCards(
                        cards.size())

                .totalCreditLimit(
                        totalLimit)

                .availableCreditLimit(
                        availableLimit)

                .totalCurrentSpend(
                        currentSpend)

                .totalRewardQuantity(
                        rewardQuantity)

                .totalRewardValue(
                        rewardValue)

                .rewardBalances(
                        rewardBalances)

                .totalOutstanding(
                        outstanding)

                .totalUnbilled(
                        unbilled)

                .activeStatements(
                        (int) statementRepository
                                .countByStatementStatus(
                                        StatementStatus.OPEN))

                .build();
    }

}