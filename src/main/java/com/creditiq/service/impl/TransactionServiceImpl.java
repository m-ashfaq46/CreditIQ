package com.creditiq.service.impl;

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

@Service
public class TransactionServiceImpl implements TransactionService {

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

        this.transactionRepository = transactionRepository;
        this.creditCardRepository = creditCardRepository;
        this.transactionMapper = transactionMapper;
        this.rewardEngine = rewardEngine;
        this.statementService = statementService;
    }

    @Override
    @Transactional
    public TransactionResponseDTO createTransaction(
            CreateTransactionRequestDTO request) {

        CreditCard creditCard =
                creditCardRepository.findById(request.getCardId())
                        .orElseThrow(() ->
                                new CardNotFoundException(request.getCardId()));

        /*
         * PAYMENT transactions are handled separately through
         * CardPayment / PaymentService.
         */
        if (request.getTransactionType() == TransactionType.PAYMENT) {
            throw new IllegalArgumentException(
                    "Payment transactions must be processed through the payment endpoint.");
        }

        CardTransaction transaction =
                transactionMapper.toEntity(request);

        transaction.setCreditCard(creditCard);

        /*
         * Reward calculation is applicable only to transactions
         * that represent eligible spending.
         *
         * Refunds, reversals, fees and cash withdrawals do not
         * earn normal purchase rewards.
         */
        if (request.getTransactionType() == TransactionType.PURCHASE) {

            RewardResult rewardResult =
                    rewardEngine.calculateReward(
                            rewardEngine.findMatchingRule(
                                    creditCard.getRewardProgram(),
                                    request.getMerchantName(),
                                    request.getCategory().name()),
                            request.getAmount());

            transaction.setRewardQuantity(
                    rewardResult.getRewardQuantity());

            transaction.setRewardMonetaryValue(
                    rewardResult.getRewardMonetaryValue());

            transaction.setRewardEligible(true);

            creditCard.setRewardQuantityBalance(
                    creditCard.getRewardQuantityBalance()
                            + rewardResult.getRewardQuantity().intValue());

            creditCard.setRewardValueBalance(
                    creditCard.getRewardValueBalance()
                            .add(rewardResult.getRewardMonetaryValue()));

        } else {

            transaction.setRewardQuantity(
                    java.math.BigDecimal.ZERO);

            transaction.setRewardMonetaryValue(
                    java.math.BigDecimal.ZERO);

            transaction.setRewardEligible(false);
        }

        /*
         * Update credit-card financial values according to
         * transaction type.
         */
        switch (request.getTransactionType()) {

            case PURCHASE:
            case FEE:
            case CASH_WITHDRAWAL:

                creditCard.setAvailableLimit(
                        creditCard.getAvailableLimit()
                                .subtract(request.getAmount()));

                creditCard.setCurrentSpend(
                        creditCard.getCurrentSpend()
                                .add(request.getAmount()));

                creditCard.setUnbilledAmount(
                        creditCard.getUnbilledAmount()
                                .add(request.getAmount()));

                break;

            case REFUND:
            case REVERSAL:

                creditCard.setAvailableLimit(
                        creditCard.getAvailableLimit()
                                .add(request.getAmount()));

                creditCard.setCurrentSpend(
                        creditCard.getCurrentSpend()
                                .subtract(request.getAmount()));

                creditCard.setUnbilledAmount(
                        creditCard.getUnbilledAmount()
                                .subtract(request.getAmount()));

                break;

            case PAYMENT:
                /*
                 * Already handled above.
                 */
                break;
        }

        creditCardRepository.save(creditCard);

        CardStatement statement =
                statementService.updateStatement(transaction);

        transaction.setCardStatement(statement);

        CardTransaction savedTransaction =
                transactionRepository.save(transaction);

        return transactionMapper.toResponseDTO(savedTransaction);
    }

    @Override
    public List<TransactionResponseDTO> getTransactionsByCardId(
            Long cardId) {

        List<CardTransaction> transactions =
                transactionRepository.findByCreditCardCardId(cardId);

        return transactions.stream()
                .map(transactionMapper::toResponseDTO)
                .toList();
    }
}