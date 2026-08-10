package com.creditiq.exception;

public class RewardRuleNotFoundException extends RuntimeException {

    public RewardRuleNotFoundException(Long ruleId) {
        super("Reward Rule not found with ID: " + ruleId);
    }
}