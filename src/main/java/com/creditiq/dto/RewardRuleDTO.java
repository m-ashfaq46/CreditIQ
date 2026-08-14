package com.creditiq.dto;

import java.math.BigDecimal;

import com.creditiq.enums.CalculationType;
import com.creditiq.enums.EligibleSpendMode;
import com.creditiq.enums.RewardProfileScope;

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
public class RewardRuleDTO {

    private Long ruleId;

    private Long programId;

    private RewardProfileScope rewardProfileScope;

    private String merchantPattern;

    private String category;

    private CalculationType calculationType;

    private BigDecimal rewardRate;

    private BigDecimal spendUnit;

    private EligibleSpendMode eligibleSpendMode;

    private BigDecimal minimumSpend;

    private BigDecimal rewardValue;

    private BigDecimal maximumReward;

    private Integer priority;

    private Boolean isActive;
}