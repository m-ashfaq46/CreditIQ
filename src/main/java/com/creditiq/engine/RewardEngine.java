package com.creditiq.engine;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;

import org.springframework.stereotype.Component;

import com.creditiq.dto.RewardResult;
import com.creditiq.entity.CreditCard;
import com.creditiq.entity.RewardProgram;
import com.creditiq.entity.RewardRule;
import com.creditiq.enums.CalculationType;
import com.creditiq.enums.EligibleSpendMode;
import com.creditiq.enums.RewardProfileScope;
import com.creditiq.repository.RewardRuleRepository;

@Component
public class RewardEngine {

    private final RewardRuleRepository rewardRuleRepository;


    public RewardEngine(
            RewardRuleRepository rewardRuleRepository) {

        this.rewardRuleRepository =
                rewardRuleRepository;
    }


    // ==========================================================
    // GET REWARD RULES
    // ==========================================================

    public List<RewardRule> getRewardRules(
            RewardProgram rewardProgram) {

        if (rewardProgram == null ||
                rewardProgram.getProgramId() == null) {

            return List.of();
        }


        return rewardRuleRepository
                .findByRewardProgramProgramIdOrderByPriorityDesc(
                        rewardProgram.getProgramId());
    }


    // ==========================================================
    // FIND MATCHING RULE
    // ==========================================================

    public RewardRule findMatchingRule(
            CreditCard creditCard,
            String merchantPattern,
            String category) {

        if (creditCard == null ||
                creditCard.getRewardProgram() == null) {

            return null;
        }


        RewardProgram rewardProgram =
                creditCard.getRewardProgram();


        List<RewardRule> rules =
                getRewardRules(rewardProgram);


        /*
         * ======================================================
         * Determine the card's reward profile.
         * ======================================================
         */

        String cardProfile =
                creditCard.getRewardProfile() != null
                        ? creditCard.getRewardProfile().name()
                        : null;


        /*
         * ======================================================
         * FIRST PASS:
         * Merchant-specific rules
         * ======================================================
         *
         * Merchant-specific rules have the highest matching
         * priority.
         *
         * Example:
         *
         * AMAZON_PRIME
         * AMAZON_NON_PRIME
         * AMAZON_PAY_PARTNER
         *
         * These must not accidentally match simply because
         * their category is SHOPPING.
         */

        for (RewardRule rule : rules) {

            if (!isActive(rule)) {
                continue;
            }


            if (!isProfileApplicable(
                    rule,
                    cardProfile)) {

                continue;
            }


            String ruleMerchant =
                    rule.getMerchantPattern();


            if (ruleMerchant == null ||
                    ruleMerchant.isBlank() ||
                    "DEFAULT".equalsIgnoreCase(
                            ruleMerchant)) {

                continue;
            }


            if (merchantPattern != null &&
                    ruleMerchant.equalsIgnoreCase(
                            merchantPattern)) {

                return rule;
            }
        }


        /*
         * ======================================================
         * SECOND PASS:
         * Category-specific rules
         * ======================================================
         *
         * IMPORTANT:
         *
         * A category rule must NOT have a merchant pattern.
         *
         * This prevents:
         *
         * AMAZON_PRIME + SHOPPING
         *
         * from incorrectly matching:
         *
         * Amazon Default Test + SHOPPING
         */

        for (RewardRule rule : rules) {

            if (!isActive(rule)) {
                continue;
            }


            if (!isProfileApplicable(
                    rule,
                    cardProfile)) {

                continue;
            }


            /*
             * Only pure category rules are considered here.
             */
            if (rule.getMerchantPattern() != null &&
                    !rule.getMerchantPattern().isBlank()) {

                continue;
            }


            String ruleCategory =
                    rule.getCategory();


            if (ruleCategory == null ||
                    ruleCategory.isBlank()) {

                continue;
            }


            if (category != null &&
                    ruleCategory.equalsIgnoreCase(
                            category)) {

                return rule;
            }
        }


        /*
         * ======================================================
         * THIRD PASS:
         * DEFAULT rule
         * ======================================================
         */

        for (RewardRule rule : rules) {

            if (!isActive(rule)) {
                continue;
            }


            if (!isProfileApplicable(
                    rule,
                    cardProfile)) {

                continue;
            }


            String ruleMerchant =
                    rule.getMerchantPattern();


            if (ruleMerchant != null &&
                    "DEFAULT".equalsIgnoreCase(
                            ruleMerchant)) {

                return rule;
            }
        }


        /*
         * No applicable rule found.
         */

        return null;
    }


    // ==========================================================
    // PROFILE MATCHING
    // ==========================================================

    private boolean isProfileApplicable(
            RewardRule rule,
            String cardProfile) {

        /*
         * Rules created before Reward Profiles were introduced
         * may currently contain NULL.
         *
         * We intentionally allow NULL here so existing rules
         * continue to work during migration.
         */

        RewardProfileScope scope =
                rule.getRewardProfileScope();


        if (scope == null) {

            return true;
        }


        /*
         * ALL applies to every card profile.
         */

        if (scope == RewardProfileScope.ALL) {

            return true;
        }


        /*
         * A profile-specific rule cannot match a card that
         * doesn't have a profile.
         */

        if (cardProfile == null) {

            return false;
        }


        return scope.name()
                .equalsIgnoreCase(cardProfile);
    }


    // ==========================================================
    // CALCULATE REWARD
    // ==========================================================

    public RewardResult calculateReward(
            RewardRule rule,
            BigDecimal amount) {

        /*
         * ------------------------------------------------------
         * No rule / invalid amount
         * ------------------------------------------------------
         */

        if (rule == null ||
                amount == null ||
                amount.compareTo(BigDecimal.ZERO) <= 0) {

            return zeroReward(
                    rule != null &&
                            rule.getRewardProgram() != null
                            ? rule.getRewardProgram()
                            .getRewardMode()
                            : null);
        }


        /*
         * ------------------------------------------------------
         * Rule must be active
         * ------------------------------------------------------
         */

        if (!isActive(rule)) {

            return zeroReward(
                    rule.getRewardProgram() != null
                            ? rule.getRewardProgram()
                            .getRewardMode()
                            : null);
        }

        /*
         * ------------------------------------------------------
         * Reward eligibility
         * ------------------------------------------------------
         *
         * Some categories are explicitly excluded from rewards.
         *
         * Example:
         * Amazon Pay ICICI excluded categories
         * → zero reward
         */
        if (rule.getEligibleSpendMode() ==
                EligibleSpendMode.NOT_ELIGIBLE) {

            return zeroReward(
                    rule.getRewardProgram() != null
                            ? rule.getRewardProgram()
                            .getRewardMode()
                            : null);
        }


        /*
         * ------------------------------------------------------
         * Minimum spend
         * ------------------------------------------------------
         *
         * Minimum spend is checked against the actual
         * transaction amount.
         */

        if (rule.getMinimumSpend() != null &&
                amount.compareTo(
                        rule.getMinimumSpend()) < 0) {

            return zeroReward(
                    rule.getRewardProgram() != null
                            ? rule.getRewardProgram()
                            .getRewardMode()
                            : null);
        }


        /*
         * ------------------------------------------------------
         * Validate spend unit
         * ------------------------------------------------------
         */

        if (rule.getSpendUnit() == null ||
                rule.getSpendUnit()
                        .compareTo(BigDecimal.ZERO) <= 0) {

            return zeroReward(
                    rule.getRewardProgram() != null
                            ? rule.getRewardProgram()
                            .getRewardMode()
                            : null);
        }


        BigDecimal spendUnit =
                rule.getSpendUnit();


        /*
         * ------------------------------------------------------
         * Determine eligible amount
         * ------------------------------------------------------
         *
         * ROUND_DOWN_TO_SPEND_UNIT:
         *
         * ₹184 with ₹100 block
         * → 1 complete block
         * → ₹100 eligible
         *
         * ₹99 with ₹100 block
         * → 0 complete blocks
         * → ₹0 eligible
         */

        BigDecimal eligibleAmount =
                amount;


        if (rule.getEligibleSpendMode() ==
                EligibleSpendMode.ROUND_DOWN_TO_SPEND_UNIT) {

            BigDecimal completeBlocks =
                    amount.divide(
                            spendUnit,
                            0,
                            RoundingMode.FLOOR);


            eligibleAmount =
                    completeBlocks.multiply(
                            spendUnit);
        }


        /*
         * No complete reward block.
         */

        if (eligibleAmount.compareTo(
                BigDecimal.ZERO) <= 0) {

            return zeroReward(
                    rule.getRewardProgram() != null
                            ? rule.getRewardProgram()
                            .getRewardMode()
                            : null);
        }


        /*
         * ------------------------------------------------------
         * Calculate reward quantity
         * ------------------------------------------------------
         */

        BigDecimal rewardQuantity;


        if (rule.getCalculationType() ==
                CalculationType.PERCENTAGE) {

            /*
             * Percentage calculation.
             *
             * Example:
             *
             * ₹100 × 5% = 5 reward units
             */

            if (rule.getRewardRate() == null) {

                return zeroReward(
                        rule.getRewardProgram() != null
                                ? rule.getRewardProgram()
                                .getRewardMode()
                                : null);
            }


            rewardQuantity =
                    eligibleAmount
                            .multiply(
                                    rule.getRewardRate())
                            .divide(
                                    BigDecimal.valueOf(100),
                                    6,
                                    RoundingMode.HALF_UP);

        } else if (rule.getCalculationType() ==
                CalculationType.POINTS_PER_SPEND) {

            /*
             * Points / coins per spend unit.
             *
             * Example:
             *
             * ₹1840
             * ₹200 block
             * 9 complete blocks
             * 9 × 4 = 36 points
             */

            if (rule.getRewardRate() == null) {

                return zeroReward(
                        rule.getRewardProgram() != null
                                ? rule.getRewardProgram()
                                .getRewardMode()
                                : null);
            }


            rewardQuantity =
                    eligibleAmount
                            .divide(
                                    spendUnit,
                                    6,
                                    RoundingMode.HALF_UP)
                            .multiply(
                                    rule.getRewardRate());

        } else {

            return zeroReward(
                    rule.getRewardProgram() != null
                            ? rule.getRewardProgram()
                            .getRewardMode()
                            : null);
        }


        /*
         * ------------------------------------------------------
         * Reward quantities are whole units
         * ------------------------------------------------------
         *
         * 4.8 → 4
         * 36.8 → 36
         */

        rewardQuantity =
                rewardQuantity.setScale(
                        0,
                        RoundingMode.FLOOR);


        /*
         * Prevent negative rewards.
         */

        if (rewardQuantity.compareTo(
                BigDecimal.ZERO) < 0) {

            rewardQuantity =
                    BigDecimal.ZERO;
        }


        /*
         * ------------------------------------------------------
         * Maximum reward
         * ------------------------------------------------------
         *
         * If configured, maximumReward limits the calculated
         * reward quantity.
         */

        if (rule.getMaximumReward() != null &&
                rewardQuantity.compareTo(
                        rule.getMaximumReward()) > 0) {

            rewardQuantity =
                    rule.getMaximumReward()
                            .setScale(
                                    0,
                                    RoundingMode.FLOOR);
        }


        /*
         * ------------------------------------------------------
         * Calculate monetary reward value
         * ------------------------------------------------------
         */

        BigDecimal rewardValue =
                BigDecimal.ZERO;


        if (rule.getRewardValue() != null) {

            rewardValue =
                    rewardQuantity.multiply(
                            rule.getRewardValue());
        }


        /*
         * ------------------------------------------------------
         * Return result
         * ------------------------------------------------------
         */

        return RewardResult.builder()
                .rewardQuantity(
                        rewardQuantity)
                .rewardMonetaryValue(
                        rewardValue)
                .rewardMode(
                        rule.getRewardProgram() != null
                                ? rule.getRewardProgram()
                                .getRewardMode()
                                : null)
                .build();
    }


    // ==========================================================
    // ACTIVE RULE CHECK
    // ==========================================================

    private boolean isActive(
            RewardRule rule) {

        return rule != null &&
                Boolean.TRUE.equals(
                        rule.getIsActive());
    }


    // ==========================================================
    // ZERO REWARD RESULT
    // ==========================================================

    private RewardResult zeroReward(
            com.creditiq.enums.RewardMode rewardMode) {

        return RewardResult.builder()
                .rewardQuantity(
                        BigDecimal.ZERO)
                .rewardMonetaryValue(
                        BigDecimal.ZERO)
                .rewardMode(
                        rewardMode)
                .build();
    }
}