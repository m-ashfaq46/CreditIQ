package com.creditiq.dto;

import com.creditiq.enums.RewardCalculationType;
import com.creditiq.enums.RewardMode;
import com.creditiq.enums.RewardRoundingType;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RewardProgramDTO {

    private Long programId;

    private String programName;

    private String programVersion;

    private RewardMode rewardMode;

    private RewardCalculationType calculationType;

    private RewardRoundingType roundingType;

    private Boolean isActive;
}