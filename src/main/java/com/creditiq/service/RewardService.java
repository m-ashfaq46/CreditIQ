package com.creditiq.service;

import java.math.BigDecimal;

import com.creditiq.entity.CreditCard;

public interface RewardService {

    BigDecimal calculateReward(CreditCard creditCard,
                               String merchantPattern,
                               String category,
                               BigDecimal amount);

}