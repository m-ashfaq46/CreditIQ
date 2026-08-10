package com.creditiq.service;

import java.util.List;

import com.creditiq.dto.RewardProgramDTO;

public interface RewardProgramService {

    RewardProgramDTO createRewardProgram(RewardProgramDTO request);

    RewardProgramDTO getRewardProgramById(Long programId);

    List<RewardProgramDTO> getAllRewardPrograms();

    RewardProgramDTO updateRewardProgram(
            Long programId,
            RewardProgramDTO request);

    void deleteRewardProgram(Long programId);
}