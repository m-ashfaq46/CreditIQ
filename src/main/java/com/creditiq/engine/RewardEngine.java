package com.creditiq.engine;

import java.util.List;

import org.springframework.stereotype.Component;

import com.creditiq.entity.RewardProgram;
import com.creditiq.entity.RewardRule;
import com.creditiq.repository.RewardRuleRepository;

import java.math.RoundingMode;
import java.math.BigDecimal;

import com.creditiq.dto.RewardResult;
import com.creditiq.enums.CalculationType;
import com.creditiq.enums.EligibleSpendMode;
import com.creditiq.enums.RewardMode;

@Component
public class RewardEngine {

    private final RewardRuleRepository rewardRuleRepository;

    public RewardEngine(RewardRuleRepository rewardRuleRepository) {
        this.rewardRuleRepository = rewardRuleRepository;
    }

    public List<RewardRule> getRewardRules(RewardProgram rewardProgram) {

        return rewardRuleRepository
                .findByRewardProgramProgramIdOrderByPriorityDesc(
                        rewardProgram.getProgramId());

    }

    public RewardRule findMatchingRule(
            RewardProgram rewardProgram,
            String merchantPattern,
            String category) {

        List<RewardRule> rules = getRewardRules(rewardProgram);

        for (RewardRule rule : rules) {

            if (rule.getMerchantPattern() != null &&
                    rule.getMerchantPattern().equalsIgnoreCase(merchantPattern)) {

                return rule;
            }

            if (rule.getCategory() != null &&
                    rule.getCategory().equalsIgnoreCase(category)) {

                return rule;
            }

            if ("DEFAULT".equalsIgnoreCase(rule.getMerchantPattern())) {

                return rule;
            }
        }

        return null;
    }

    public RewardResult calculateReward(
            RewardRule rule,
            BigDecimal amount) {

        if (rule == null) {

            return RewardResult.builder()
                    .rewardQuantity(BigDecimal.ZERO)
                    .rewardMonetaryValue(BigDecimal.ZERO)
                    .rewardMode(null)
                    .build();
        }

        BigDecimal eligibleAmount = amount;

        if (rule.getEligibleSpendMode() == EligibleSpendMode.ROUND_DOWN_TO_SPEND_UNIT) {

            BigDecimal spendMultiplier = amount
                    .divide(rule.getSpendUnit(), 0, RoundingMode.FLOOR);

            eligibleAmount = spendMultiplier.multiply(rule.getSpendUnit());
        }

        BigDecimal rewardQuantity;

        if (rule.getCalculationType() == CalculationType.PERCENTAGE) {

            rewardQuantity = eligibleAmount
                    .multiply(rule.getRewardRate())
                    .divide(BigDecimal.valueOf(100), 6, RoundingMode.HALF_UP);

        } else {

            rewardQuantity = eligibleAmount
                    .divide(rule.getSpendUnit(), 6, RoundingMode.HALF_UP)
                    .multiply(rule.getRewardRate());

        }

        rewardQuantity = rewardQuantity.setScale(0, RoundingMode.FLOOR);

        BigDecimal rewardValue = rewardQuantity
                .multiply(rule.getRewardValue());

        return RewardResult.builder()
                .rewardQuantity(rewardQuantity)
                .rewardMonetaryValue(rewardValue)
                .rewardMode(rule.getRewardProgram().getRewardMode())
                .build();

    }

}