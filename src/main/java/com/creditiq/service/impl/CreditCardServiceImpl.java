package com.creditiq.service.impl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.creditiq.dto.CreateCreditCardRequestDTO;
import com.creditiq.dto.CreditCardResponseDTO;
import com.creditiq.entity.CreditCard;
import com.creditiq.entity.RewardProgram;
import com.creditiq.entity.User;
import com.creditiq.mapper.CreditCardMapper;
import com.creditiq.repository.CreditCardRepository;
import com.creditiq.repository.RewardProgramRepository;
import com.creditiq.repository.UserRepository;
import com.creditiq.service.CreditCardService;

@Service
public class CreditCardServiceImpl implements CreditCardService {

    private final CreditCardRepository creditCardRepository;

    private final UserRepository userRepository;

    private final RewardProgramRepository rewardProgramRepository;

    private final CreditCardMapper creditCardMapper;


    public CreditCardServiceImpl(
            CreditCardRepository creditCardRepository,
            UserRepository userRepository,
            RewardProgramRepository rewardProgramRepository,
            CreditCardMapper creditCardMapper) {

        this.creditCardRepository =
                creditCardRepository;

        this.userRepository =
                userRepository;

        this.rewardProgramRepository =
                rewardProgramRepository;

        this.creditCardMapper =
                creditCardMapper;
    }


    @Override
    public CreditCardResponseDTO createCreditCard(
            CreateCreditCardRequestDTO request) {

        /*
         * Find the user who owns the card.
         */
        User user =
                userRepository.findById(
                                request.getUserId())
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "User not found."));


        /*
         * Find the reward program selected
         * for this credit card.
         */
        RewardProgram rewardProgram =
                rewardProgramRepository.findById(
                                request.getRewardProgramId())
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Reward program not found."));


        /*
         * Create the credit card entity.
         *
         * rewardProfile is already copied by
         * CreditCardMapper.
         */
        CreditCard creditCard =
                creditCardMapper.toEntity(request);


        /*
         * Assign relationships.
         */
        creditCard.setUser(user);

        creditCard.setRewardProgram(
                rewardProgram);


        /*
         * Save the credit card.
         */
        CreditCard savedCard =
                creditCardRepository.save(
                        creditCard);


        return creditCardMapper.toResponseDTO(
                savedCard);
    }


    @Override
    public CreditCardResponseDTO getCreditCardById(
            Long cardId) {

        CreditCard creditCard =
                creditCardRepository.findById(
                                cardId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Credit Card not found."));


        return creditCardMapper.toResponseDTO(
                creditCard);
    }


    @Override
    public List<CreditCardResponseDTO> getCardsByUserId(
            Long userId) {

        List<CreditCard> cards =
                creditCardRepository
                        .findByUserUserId(userId);


        return cards.stream()
                .map(creditCardMapper::toResponseDTO)
                .collect(Collectors.toList());
    }


    @Override
    public CreditCardResponseDTO updateCreditCard(
            Long cardId,
            CreateCreditCardRequestDTO request) {

        CreditCard creditCard =
                creditCardRepository.findById(
                                cardId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Credit Card not found."));


        creditCard.setBankName(
                request.getBankName());

        creditCard.setCardName(
                request.getCardName());

        creditCard.setTotalLimit(
                request.getTotalLimit());

        creditCard.setStatementDate(
                request.getStatementDate());

        creditCard.setDueDate(
                request.getDueDate());

        creditCard.setAnnualFee(
                request.getAnnualFee());

        creditCard.setFeeWaiverTarget(
                request.getFeeWaiverTarget());


        /*
         * Update reward program if supplied.
         */
        if (request.getRewardProgramId() != null) {

            RewardProgram rewardProgram =
                    rewardProgramRepository.findById(
                                    request.getRewardProgramId())
                            .orElseThrow(() ->
                                    new RuntimeException(
                                            "Reward program not found."));


            creditCard.setRewardProgram(
                    rewardProgram);
        }


        /*
         * Update reward profile if supplied.
         *
         * This allows a user to change an Amazon Pay
         * ICICI card from PRIME to NON_PRIME later
         * without creating another card.
         */
        if (request.getRewardProfile() != null) {

            creditCard.setRewardProfile(
                    request.getRewardProfile());
        }


        /*
         * Save the updated credit card.
         */
        CreditCard updatedCard =
                creditCardRepository.save(
                        creditCard);


        return creditCardMapper.toResponseDTO(
                updatedCard);
    }


    @Override
    public void deleteCreditCard(
            Long cardId) {

        CreditCard creditCard =
                creditCardRepository.findById(
                                cardId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Credit Card not found."));


        creditCardRepository.delete(
                creditCard);
    }
}