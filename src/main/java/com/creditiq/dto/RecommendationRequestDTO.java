package com.creditiq.dto;

import java.math.BigDecimal;

import com.creditiq.enums.TransactionCategory;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RecommendationRequestDTO {

    private String merchantName;

    private TransactionCategory category;

    private BigDecimal amount;

}