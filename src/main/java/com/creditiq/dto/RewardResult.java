package com.creditiq.dto;

import java.math.BigDecimal;

import com.creditiq.enums.RewardMode;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RewardResult {

    private BigDecimal rewardQuantity;

    private BigDecimal rewardMonetaryValue;

    private RewardMode rewardMode;

}