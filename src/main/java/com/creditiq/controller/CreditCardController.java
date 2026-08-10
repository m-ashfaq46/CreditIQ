package com.creditiq.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.creditiq.dto.CreateCreditCardRequestDTO;
import com.creditiq.dto.CreditCardResponseDTO;
import com.creditiq.service.CreditCardService;

import java.util.List;

@RestController
@RequestMapping("/api/v1/cards")
public class CreditCardController {

    private final CreditCardService creditCardService;

    public CreditCardController(CreditCardService creditCardService) {
        this.creditCardService = creditCardService;
    }

    @PostMapping
    public ResponseEntity<CreditCardResponseDTO> createCreditCard(
            @RequestBody CreateCreditCardRequestDTO request) {

        CreditCardResponseDTO response =
                creditCardService.createCreditCard(request);

        return new ResponseEntity<>(
                response,
                HttpStatus.CREATED);
    }

    @GetMapping("/{cardId}")
    public ResponseEntity<CreditCardResponseDTO> getCreditCardById(
            @PathVariable Long cardId) {

        CreditCardResponseDTO response =
                creditCardService.getCreditCardById(cardId);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<CreditCardResponseDTO>> getCardsByUserId(
            @PathVariable Long userId) {

        List<CreditCardResponseDTO> cards =
                creditCardService.getCardsByUserId(userId);

        return ResponseEntity.ok(cards);
    }

    @PutMapping("/{cardId}")
    public ResponseEntity<CreditCardResponseDTO> updateCreditCard(
            @PathVariable Long cardId,
            @RequestBody CreateCreditCardRequestDTO request) {

        CreditCardResponseDTO response =
                creditCardService.updateCreditCard(
                        cardId,
                        request);

        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{cardId}")
    public ResponseEntity<String> deleteCreditCard(
            @PathVariable Long cardId) {

        creditCardService.deleteCreditCard(cardId);

        return ResponseEntity.ok(
                "Credit card deleted successfully.");
    }
}