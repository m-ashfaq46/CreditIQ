package com.creditiq.service.impl;

import java.math.BigDecimal;

import org.springframework.stereotype.Service;

import com.creditiq.entity.CreditCard;
import com.creditiq.repository.RewardRuleRepository;
import com.creditiq.service.RewardService;

@Service
public class RewardServiceImpl implements RewardService {

    private final RewardRuleRepository rewardRuleRepository;

    public RewardServiceImpl(RewardRuleRepository rewardRuleRepository) {

        this.rewardRuleRepository = rewardRuleRepository;
    }

    @Override
    public BigDecimal calculateReward(CreditCard creditCard,
                                      String merchantPattern,
                                      String category,
                                      BigDecimal amount) {

        return BigDecimal.ZERO;

    }

}