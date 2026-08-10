package com.creditiq.service;

import java.util.List;

import com.creditiq.dto.RewardRuleDTO;

public interface RewardRuleService {

    RewardRuleDTO createRewardRule(RewardRuleDTO request);

    RewardRuleDTO getRewardRuleById(Long ruleId);

    List<RewardRuleDTO> getRewardRulesByProgram(Long programId);

    RewardRuleDTO updateRewardRule(
            Long ruleId,
            RewardRuleDTO request);

    void deleteRewardRule(Long ruleId);
}