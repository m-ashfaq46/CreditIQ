package com.creditiq.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.creditiq.dto.RecommendationRequestDTO;
import com.creditiq.dto.RecommendationResponseDTO;
import com.creditiq.service.RecommendationService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/recommendations")
public class RecommendationController {

    private final RecommendationService recommendationService;

    public RecommendationController(
            RecommendationService recommendationService) {

        this.recommendationService = recommendationService;
    }

    @PostMapping
    public ResponseEntity<List<RecommendationResponseDTO>> recommendCards(
            @Valid @RequestBody RecommendationRequestDTO request) {

        return ResponseEntity.ok(
                recommendationService.recommendCards(request));
    }

}