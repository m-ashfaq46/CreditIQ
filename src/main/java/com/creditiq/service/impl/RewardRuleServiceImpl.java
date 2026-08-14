package com.creditiq.service.impl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.creditiq.dto.RewardRuleDTO;
import com.creditiq.entity.RewardProgram;
import com.creditiq.entity.RewardRule;
import com.creditiq.exception.RewardProgramNotFoundException;
import com.creditiq.exception.RewardRuleNotFoundException;
import com.creditiq.repository.RewardProgramRepository;
import com.creditiq.repository.RewardRuleRepository;
import com.creditiq.service.RewardRuleService;

@Service
public class RewardRuleServiceImpl implements RewardRuleService {

    private final RewardRuleRepository rewardRuleRepository;

    private final RewardProgramRepository rewardProgramRepository;


    public RewardRuleServiceImpl(
            RewardRuleRepository rewardRuleRepository,
            RewardProgramRepository rewardProgramRepository) {

        this.rewardRuleRepository =
                rewardRuleRepository;

        this.rewardProgramRepository =
                rewardProgramRepository;
    }


    @Override
    @Transactional
    public RewardRuleDTO createRewardRule(
            RewardRuleDTO request) {

        RewardProgram rewardProgram =
                rewardProgramRepository.findById(
                                request.getProgramId())
                        .orElseThrow(() ->
                                new RewardProgramNotFoundException(
                                        request.getProgramId()));


        RewardRule rewardRule =
                RewardRule.builder()

                        .rewardProgram(
                                rewardProgram)

                        .rewardProfileScope(
                                request.getRewardProfileScope())

                        .merchantPattern(
                                request.getMerchantPattern())

                        .category(
                                request.getCategory())

                        .calculationType(
                                request.getCalculationType())

                        .rewardRate(
                                request.getRewardRate())

                        .spendUnit(
                                request.getSpendUnit())

                        .eligibleSpendMode(
                                request.getEligibleSpendMode())

                        .minimumSpend(
                                request.getMinimumSpend())

                        .rewardValue(
                                request.getRewardValue())

                        .maximumReward(
                                request.getMaximumReward())

                        .priority(
                                request.getPriority())

                        .isActive(
                                request.getIsActive())

                        .build();


        RewardRule savedRule =
                rewardRuleRepository.save(
                        rewardRule);


        return toDTO(savedRule);
    }


    @Override
    @Transactional(readOnly = true)
    public RewardRuleDTO getRewardRuleById(
            Long ruleId) {

        RewardRule rewardRule =
                rewardRuleRepository.findById(
                                ruleId)
                        .orElseThrow(() ->
                                new RewardRuleNotFoundException(
                                        ruleId));


        return toDTO(rewardRule);
    }


    @Override
    @Transactional(readOnly = true)
    public List<RewardRuleDTO> getRewardRulesByProgram(
            Long programId) {

        if (!rewardProgramRepository.existsById(
                programId)) {

            throw new RewardProgramNotFoundException(
                    programId);
        }


        return rewardRuleRepository
                .findByRewardProgramProgramIdOrderByPriorityDesc(
                        programId)

                .stream()

                .map(this::toDTO)

                .collect(Collectors.toList());
    }


    @Override
    @Transactional
    public RewardRuleDTO updateRewardRule(
            Long ruleId,
            RewardRuleDTO request) {

        RewardRule rewardRule =
                rewardRuleRepository.findById(
                                ruleId)
                        .orElseThrow(() ->
                                new RewardRuleNotFoundException(
                                        ruleId));


        RewardProgram rewardProgram =
                rewardProgramRepository.findById(
                                request.getProgramId())
                        .orElseThrow(() ->
                                new RewardProgramNotFoundException(
                                        request.getProgramId()));


        rewardRule.setRewardProgram(
                rewardProgram);

        rewardRule.setRewardProfileScope(
                request.getRewardProfileScope());

        rewardRule.setMerchantPattern(
                request.getMerchantPattern());

        rewardRule.setCategory(
                request.getCategory());

        rewardRule.setCalculationType(
                request.getCalculationType());

        rewardRule.setRewardRate(
                request.getRewardRate());

        rewardRule.setSpendUnit(
                request.getSpendUnit());

        rewardRule.setEligibleSpendMode(
                request.getEligibleSpendMode());

        rewardRule.setMinimumSpend(
                request.getMinimumSpend());

        rewardRule.setRewardValue(
                request.getRewardValue());

        rewardRule.setMaximumReward(
                request.getMaximumReward());

        rewardRule.setPriority(
                request.getPriority());

        rewardRule.setIsActive(
                request.getIsActive());


        RewardRule updatedRule =
                rewardRuleRepository.save(
                        rewardRule);


        return toDTO(updatedRule);
    }


    @Override
    @Transactional
    public void deleteRewardRule(
            Long ruleId) {

        RewardRule rewardRule =
                rewardRuleRepository.findById(
                                ruleId)
                        .orElseThrow(() ->
                                new RewardRuleNotFoundException(
                                        ruleId));


        rewardRuleRepository.delete(
                rewardRule);
    }


    private RewardRuleDTO toDTO(
            RewardRule rewardRule) {

        return RewardRuleDTO.builder()

                .ruleId(
                        rewardRule.getRuleId())

                .programId(
                        rewardRule
                                .getRewardProgram()
                                .getProgramId())

                .rewardProfileScope(
                        rewardRule
                                .getRewardProfileScope())

                .merchantPattern(
                        rewardRule
                                .getMerchantPattern())

                .category(
                        rewardRule
                                .getCategory())

                .calculationType(
                        rewardRule
                                .getCalculationType())

                .rewardRate(
                        rewardRule
                                .getRewardRate())

                .spendUnit(
                        rewardRule
                                .getSpendUnit())

                .eligibleSpendMode(
                        rewardRule
                                .getEligibleSpendMode())

                .minimumSpend(
                        rewardRule
                                .getMinimumSpend())

                .rewardValue(
                        rewardRule
                                .getRewardValue())

                .maximumReward(
                        rewardRule
                                .getMaximumReward())

                .priority(
                        rewardRule
                                .getPriority())

                .isActive(
                        rewardRule
                                .getIsActive())

                .build();
    }
}