package com.creditiq.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.creditiq.dto.StatementResponseDTO;
import com.creditiq.entity.CardStatement;
import com.creditiq.mapper.StatementMapper;
import com.creditiq.service.StatementService;

@RestController
@RequestMapping("/api/v1/statements")
public class StatementController {

    private final StatementService statementService;
    private final StatementMapper statementMapper;

    public StatementController(
            StatementService statementService,
            StatementMapper statementMapper) {

        this.statementService = statementService;
        this.statementMapper = statementMapper;
    }

    @GetMapping("/card/{cardId}")
    public ResponseEntity<List<StatementResponseDTO>> getStatementsByCardId(
            @PathVariable Long cardId) {

        List<CardStatement> statements =
                statementService.getStatementsByCardId(cardId);

        List<StatementResponseDTO> response =
                statements.stream()
                        .map(statementMapper::toResponseDTO)
                        .toList();

        return ResponseEntity.ok(response);
    }

    @PostMapping("/{statementId}/close")
    public ResponseEntity<StatementResponseDTO> closeStatement(
            @PathVariable Long statementId) {

        CardStatement statement =
                statementService.closeStatement(statementId);

        return ResponseEntity.ok(
                statementMapper.toResponseDTO(statement));
    }
}