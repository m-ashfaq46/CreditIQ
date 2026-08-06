package com.creditiq.service;

import java.util.List;

import com.creditiq.dto.RecommendationRequestDTO;
import com.creditiq.dto.RecommendationResponseDTO;

public interface RecommendationService {

    List<RecommendationResponseDTO> recommendCards(
            RecommendationRequestDTO request);

}