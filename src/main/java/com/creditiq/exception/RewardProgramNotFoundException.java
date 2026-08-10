package com.creditiq.exception;

public class RewardProgramNotFoundException extends RuntimeException {

    public RewardProgramNotFoundException(Long programId) {
        super("Reward Program not found with ID: " + programId);
    }
}