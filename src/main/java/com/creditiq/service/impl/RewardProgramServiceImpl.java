package com.creditiq.service.impl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.creditiq.dto.RewardProgramDTO;
import com.creditiq.entity.RewardProgram;
import com.creditiq.exception.RewardProgramNotFoundException;
import com.creditiq.repository.RewardProgramRepository;
import com.creditiq.service.RewardProgramService;

@Service
public class RewardProgramServiceImpl implements RewardProgramService {

    private final RewardProgramRepository rewardProgramRepository;

    public RewardProgramServiceImpl(
            RewardProgramRepository rewardProgramRepository) {

        this.rewardProgramRepository = rewardProgramRepository;
    }

    @Override
    @Transactional
    public RewardProgramDTO createRewardProgram(
            RewardProgramDTO request) {

        RewardProgram rewardProgram = RewardProgram.builder()
                .programName(request.getProgramName())
                .programVersion(request.getProgramVersion())
                .rewardMode(request.getRewardMode())
                .calculationType(request.getCalculationType())
                .roundingType(request.getRoundingType())
                .isActive(request.getIsActive())
                .build();

        RewardProgram savedProgram =
                rewardProgramRepository.save(rewardProgram);

        return toDTO(savedProgram);
    }

    @Override
    @Transactional(readOnly = true)
    public RewardProgramDTO getRewardProgramById(
            Long programId) {

        RewardProgram rewardProgram =
                rewardProgramRepository.findById(programId)
                        .orElseThrow(() ->
                                new RewardProgramNotFoundException(
                                        programId));

        return toDTO(rewardProgram);
    }

    @Override
    @Transactional(readOnly = true)
    public List<RewardProgramDTO> getAllRewardPrograms() {

        return rewardProgramRepository.findAll()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public RewardProgramDTO updateRewardProgram(
            Long programId,
            RewardProgramDTO request) {

        RewardProgram rewardProgram =
                rewardProgramRepository.findById(programId)
                        .orElseThrow(() ->
                                new RewardProgramNotFoundException(
                                        programId));

        rewardProgram.setProgramName(request.getProgramName());
        rewardProgram.setProgramVersion(request.getProgramVersion());
        rewardProgram.setRewardMode(request.getRewardMode());
        rewardProgram.setCalculationType(request.getCalculationType());
        rewardProgram.setRoundingType(request.getRoundingType());
        rewardProgram.setIsActive(request.getIsActive());

        RewardProgram updatedProgram =
                rewardProgramRepository.save(rewardProgram);

        return toDTO(updatedProgram);
    }

    @Override
    @Transactional
    public void deleteRewardProgram(Long programId) {

        RewardProgram rewardProgram =
                rewardProgramRepository.findById(programId)
                        .orElseThrow(() ->
                                new RewardProgramNotFoundException(
                                        programId));

        rewardProgramRepository.delete(rewardProgram);
    }

    private RewardProgramDTO toDTO(
            RewardProgram rewardProgram) {

        return RewardProgramDTO.builder()
                .programId(rewardProgram.getProgramId())
                .programName(rewardProgram.getProgramName())
                .programVersion(rewardProgram.getProgramVersion())
                .rewardMode(rewardProgram.getRewardMode())
                .calculationType(rewardProgram.getCalculationType())
                .roundingType(rewardProgram.getRoundingType())
                .isActive(rewardProgram.getIsActive())
                .build();
    }
}