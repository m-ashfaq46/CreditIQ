package com.creditiq.service.impl;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.creditiq.dto.CreateTransactionRequestDTO;
import com.creditiq.dto.RewardResult;
import com.creditiq.dto.TransactionResponseDTO;
import com.creditiq.engine.RewardEngine;
import com.creditiq.entity.CardStatement;
import com.creditiq.entity.CardTransaction;
import com.creditiq.entity.CreditCard;
import com.creditiq.enums.TransactionType;
import com.creditiq.exception.CardNotFoundException;
import com.creditiq.mapper.TransactionMapper;
import com.creditiq.repository.CardTransactionRepository;
import com.creditiq.repository.CreditCardRepository;
import com.creditiq.service.StatementService;
import com.creditiq.service.TransactionService;

import com.creditiq.entity.RewardRule;
import com.creditiq.enums.EligibleSpendMode;

@Service
public class TransactionServiceImpl
        implements TransactionService {

    private final CardTransactionRepository transactionRepository;

    private final CreditCardRepository creditCardRepository;

    private final TransactionMapper transactionMapper;

    private final RewardEngine rewardEngine;

    private final StatementService statementService;


    public TransactionServiceImpl(
            CardTransactionRepository transactionRepository,
            CreditCardRepository creditCardRepository,
            TransactionMapper transactionMapper,
            RewardEngine rewardEngine,
            StatementService statementService) {

        this.transactionRepository =
                transactionRepository;

        this.creditCardRepository =
                creditCardRepository;

        this.transactionMapper =
                transactionMapper;

        this.rewardEngine =
                rewardEngine;

        this.statementService =
                statementService;
    }


    @Override
    @Transactional
    public TransactionResponseDTO createTransaction(
            CreateTransactionRequestDTO request) {

        /*
         * ======================================================
         * FIND CREDIT CARD
         * ======================================================
         */

        CreditCard creditCard =
                creditCardRepository.findById(
                                request.getCardId())
                        .orElseThrow(() ->
                                new CardNotFoundException(
                                        request.getCardId()));


        /*
         * ======================================================
         * PAYMENT TRANSACTIONS
         * ======================================================
         *
         * Payment transactions are handled separately
         * through CardPayment / PaymentService.
         */

        if (request.getTransactionType() ==
                TransactionType.PAYMENT) {

            throw new IllegalArgumentException(
                    "Payment transactions must be processed through the payment endpoint.");
        }


        /*
         * ======================================================
         * CREATE TRANSACTION ENTITY
         * ======================================================
         */

        CardTransaction transaction =
                transactionMapper.toEntity(
                        request);


        transaction.setCreditCard(
                creditCard);


        /*
         * ======================================================
         * REWARD CALCULATION
         * ======================================================
         *
         * Only PURCHASE transactions earn normal rewards.
         *
         * RewardEngine receives the complete CreditCard so it
         * can use:
         *
         * CreditCard
         *      ↓
         * RewardProgram
         *      ↓
         * RewardProfile
         *      ↓
         * RewardRule
         *
         * RewardResult contains:
         *
         * rewardQuantity
         * rewardMonetaryValue
         * rewardMode
         */

        if (request.getTransactionType() ==
                TransactionType.PURCHASE) {

            RewardRule rewardRule =
                    rewardEngine.findMatchingRule(
                            creditCard,
                            request.getMerchantName(),
                            request.getCategory()
                                    .name());

            RewardResult rewardResult =
                    rewardEngine.calculateReward(
                            rewardRule,
                            request.getAmount());


            /*
             * Store reward quantity earned
             * by this transaction.
             */

            transaction.setRewardQuantity(
                    rewardResult.getRewardQuantity());


            /*
             * Store the actual monetary value
             * of the reward.
             *
             * This value comes from the reward rule
             * and is NOT based on a universal
             * points-to-rupee conversion.
             */

            transaction.setRewardMonetaryValue(
                    rewardResult.getRewardMonetaryValue());


            /*
             * Store the reward currency/mode.
             *
             * Examples:
             *
             * CASHBACK
             * REWARD_POINTS
             * NOVIO_COINS
             */

            transaction.setRewardMode(
                    rewardResult.getRewardMode());


            /*
             * Mark the transaction as reward eligible.
             */

            transaction.setRewardEligible(
                    rewardRule != null &&
                            rewardRule.getEligibleSpendMode()
                                    != EligibleSpendMode.NOT_ELIGIBLE);


            /*
             * ==================================================
             * UPDATE ACCUMULATED REWARD QUANTITY
             * ==================================================
             */

            creditCard.setRewardQuantityBalance(
                    creditCard.getRewardQuantityBalance()
                            + rewardResult
                            .getRewardQuantity()
                            .intValue());


            /*
             * ==================================================
             * UPDATE ACCUMULATED MONETARY REWARD VALUE
             * ==================================================
             */

            creditCard.setRewardValueBalance(
                    creditCard.getRewardValueBalance()
                            .add(
                                    rewardResult
                                            .getRewardMonetaryValue()));
        }

        else {

            /*
             * ==================================================
             * NON-REWARD TRANSACTION
             * ==================================================
             */

            transaction.setRewardQuantity(
                    BigDecimal.ZERO);


            transaction.setRewardMonetaryValue(
                    BigDecimal.ZERO);


            /*
             * Non-reward transactions do not have
             * a reward currency.
             */

            transaction.setRewardMode(
                    null);


            transaction.setRewardEligible(
                    false);
        }


        /*
         * ======================================================
         * UPDATE CREDIT CARD FINANCIAL VALUES
         * ======================================================
         */

        switch (request.getTransactionType()) {

            case PURCHASE:
            case FEE:
            case CASH_WITHDRAWAL:

                /*
                 * Reduce available credit.
                 */

                creditCard.setAvailableLimit(
                        creditCard.getAvailableLimit()
                                .subtract(
                                        request.getAmount()));


                /*
                 * Increase current spend.
                 */

                creditCard.setCurrentSpend(
                        creditCard.getCurrentSpend()
                                .add(
                                        request.getAmount()));


                /*
                 * Increase unbilled amount.
                 */

                creditCard.setUnbilledAmount(
                        creditCard.getUnbilledAmount()
                                .add(
                                        request.getAmount()));

                break;


            case REFUND:
            case REVERSAL:

                /*
                 * Restore available credit.
                 */

                creditCard.setAvailableLimit(
                        creditCard.getAvailableLimit()
                                .add(
                                        request.getAmount()));


                /*
                 * Reduce current spend.
                 */

                creditCard.setCurrentSpend(
                        creditCard.getCurrentSpend()
                                .subtract(
                                        request.getAmount()));


                /*
                 * Reduce unbilled amount.
                 */

                creditCard.setUnbilledAmount(
                        creditCard.getUnbilledAmount()
                                .subtract(
                                        request.getAmount()));

                break;


            case PAYMENT:

                /*
                 * PAYMENT transactions are already
                 * rejected above and are handled through
                 * the payment endpoint.
                 */

                break;
        }


        /*
         * ======================================================
         * SAVE CREDIT CARD
         * ======================================================
         */

        creditCardRepository.save(
                creditCard);


        /*
         * ======================================================
         * UPDATE STATEMENT
         * ======================================================
         */

        CardStatement statement =
                statementService.updateStatement(
                        transaction);


        transaction.setCardStatement(
                statement);


        /*
         * ======================================================
         * SAVE TRANSACTION
         * ======================================================
         */

        CardTransaction savedTransaction =
                transactionRepository.save(
                        transaction);


        /*
         * ======================================================
         * RETURN RESPONSE
         * ======================================================
         */

        return transactionMapper.toResponseDTO(
                savedTransaction);
    }


    @Override
    public List<TransactionResponseDTO>
    getTransactionsByCardId(
            Long cardId) {

        List<CardTransaction> transactions =
                transactionRepository
                        .findByCreditCardCardId(
                                cardId);


        return transactions.stream()
                .map(transactionMapper::toResponseDTO)
                .toList();
    }


    @Override
    public List<TransactionResponseDTO>
    getTransactionsByStatementId(
            Long statementId) {

        List<CardTransaction> transactions =
                transactionRepository
                        .findByCardStatementStatementId(
                                statementId);


        return transactions.stream()
                .map(transactionMapper::toResponseDTO)
                .toList();
    }
}