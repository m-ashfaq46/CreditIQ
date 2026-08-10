package com.creditiq.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.creditiq.dto.RewardProgramDTO;
import com.creditiq.service.RewardProgramService;

@RestController
@RequestMapping("/api/v1/reward-programs")
public class RewardProgramController {

    private final RewardProgramService rewardProgramService;

    public RewardProgramController(
            RewardProgramService rewardProgramService) {

        this.rewardProgramService = rewardProgramService;
    }

    @PostMapping
    public ResponseEntity<RewardProgramDTO> createRewardProgram(
            @RequestBody RewardProgramDTO request) {

        RewardProgramDTO response =
                rewardProgramService.createRewardProgram(request);

        return new ResponseEntity<>(
                response,
                HttpStatus.CREATED);
    }

    @GetMapping("/{programId}")
    public ResponseEntity<RewardProgramDTO> getRewardProgramById(
            @PathVariable Long programId) {

        return ResponseEntity.ok(
                rewardProgramService.getRewardProgramById(
                        programId));
    }

    @GetMapping
    public ResponseEntity<List<RewardProgramDTO>>
    getAllRewardPrograms() {

        return ResponseEntity.ok(
                rewardProgramService.getAllRewardPrograms());
    }

    @PutMapping("/{programId}")
    public ResponseEntity<RewardProgramDTO> updateRewardProgram(
            @PathVariable Long programId,
            @RequestBody RewardProgramDTO request) {

        return ResponseEntity.ok(
                rewardProgramService.updateRewardProgram(
                        programId,
                        request));
    }

    @DeleteMapping("/{programId}")
    public ResponseEntity<String> deleteRewardProgram(
            @PathVariable Long programId) {

        rewardProgramService.deleteRewardProgram(programId);

        return ResponseEntity.ok(
                "Reward program deleted successfully.");
    }
}