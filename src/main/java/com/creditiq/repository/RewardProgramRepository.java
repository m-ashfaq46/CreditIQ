package com.creditiq.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.creditiq.entity.RewardProgram;

public interface RewardProgramRepository
        extends JpaRepository<RewardProgram, Long> {

    Optional<RewardProgram> findByProgramName(String programName);

}