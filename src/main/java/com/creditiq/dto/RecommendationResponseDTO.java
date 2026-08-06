package com.creditiq.dto;

import java.math.BigDecimal;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class RecommendationResponseDTO {

    private Long cardId;

    private String cardName;

    private BigDecimal rewardQuantity;

    private BigDecimal rewardValue;

}