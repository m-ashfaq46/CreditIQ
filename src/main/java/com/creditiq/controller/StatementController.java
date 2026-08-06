package com.creditiq.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.creditiq.entity.CardStatement;
import com.creditiq.service.StatementService;

@RestController
@RequestMapping("/api/v1/statements")
public class StatementController {

    private final StatementService statementService;

    public StatementController(StatementService statementService) {
        this.statementService = statementService;
    }

    @PostMapping("/{statementId}/close")
    public ResponseEntity<CardStatement> closeStatement(
            @PathVariable Long statementId) {

        return ResponseEntity.ok(
                statementService.closeStatement(statementId));
    }

}