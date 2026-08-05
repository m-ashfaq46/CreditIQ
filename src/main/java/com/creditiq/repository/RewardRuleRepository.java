package com.creditiq.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.creditiq.entity.RewardRule;

public interface RewardRuleRepository
        extends JpaRepository<RewardRule, Long> {

    List<RewardRule> findByRewardProgramProgramIdOrderByPriorityDesc(Long programId);

}