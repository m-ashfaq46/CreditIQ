package com.creditiq.service.impl;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

import org.springframework.stereotype.Service;

import com.creditiq.dto.RecommendationRequestDTO;
import com.creditiq.dto.RecommendationResponseDTO;
import com.creditiq.dto.RewardResult;
import com.creditiq.engine.RewardEngine;
import com.creditiq.entity.CreditCard;
import com.creditiq.entity.RewardRule;
import com.creditiq.repository.CreditCardRepository;
import com.creditiq.service.RecommendationService;

@Service
public class RecommendationServiceImpl
        implements RecommendationService {

    private final CreditCardRepository creditCardRepository;

    private final RewardEngine rewardEngine;

    public RecommendationServiceImpl(
            CreditCardRepository creditCardRepository,
            RewardEngine rewardEngine) {

        this.creditCardRepository =
                creditCardRepository;

        this.rewardEngine =
                rewardEngine;
    }

    @Override
    public List<RecommendationResponseDTO> recommendCards(
            RecommendationRequestDTO request) {

        List<RecommendationResponseDTO> recommendations =
                new ArrayList<>();

        List<CreditCard> cards =
                creditCardRepository.findAll();

        for (CreditCard card : cards) {

            RewardRule rule =
                    rewardEngine.findMatchingRule(
                            card,
                            request.getMerchantName(),
                            request.getCategory().name());

            if (rule == null) {
                continue;
            }

            RewardResult reward =
                    rewardEngine.calculateReward(
                            rule,
                            request.getAmount());

            recommendations.add(
                    RecommendationResponseDTO.builder()
                            .cardId(card.getCardId())
                            .cardName(card.getCardName())
                            .rewardQuantity(
                                    reward.getRewardQuantity())
                            .rewardValue(
                                    reward.getRewardMonetaryValue())
                            .build());
        }

        recommendations.sort(
                Comparator.comparing(
                                RecommendationResponseDTO::getRewardValue)
                        .reversed());

        return recommendations;
    }

}