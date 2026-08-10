package com.creditiq.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.creditiq.dto.RewardRuleDTO;
import com.creditiq.service.RewardRuleService;

@RestController
@RequestMapping("/api/v1/reward-rules")
public class RewardRuleController {

    private final RewardRuleService rewardRuleService;

    public RewardRuleController(
            RewardRuleService rewardRuleService) {

        this.rewardRuleService = rewardRuleService;
    }

    @PostMapping
    public ResponseEntity<RewardRuleDTO> createRewardRule(
            @RequestBody RewardRuleDTO request) {

        RewardRuleDTO response =
                rewardRuleService.createRewardRule(request);

        return new ResponseEntity<>(
                response,
                HttpStatus.CREATED);
    }

    @GetMapping("/{ruleId}")
    public ResponseEntity<RewardRuleDTO> getRewardRuleById(
            @PathVariable Long ruleId) {

        return ResponseEntity.ok(
                rewardRuleService.getRewardRuleById(ruleId));
    }

    @GetMapping("/program/{programId}")
    public ResponseEntity<List<RewardRuleDTO>>
    getRewardRulesByProgram(
            @PathVariable Long programId) {

        return ResponseEntity.ok(
                rewardRuleService.getRewardRulesByProgram(
                        programId));
    }

    @PutMapping("/{ruleId}")
    public ResponseEntity<RewardRuleDTO> updateRewardRule(
            @PathVariable Long ruleId,
            @RequestBody RewardRuleDTO request) {

        return ResponseEntity.ok(
                rewardRuleService.updateRewardRule(
                        ruleId,
                        request));
    }

    @DeleteMapping("/{ruleId}")
    public ResponseEntity<String> deleteRewardRule(
            @PathVariable Long ruleId) {

        rewardRuleService.deleteRewardRule(ruleId);

        return ResponseEntity.ok(
                "Reward rule deleted successfully.");
    }
}