package com.creditiq.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.creditiq.dto.CreateCreditCardRequestDTO;
import com.creditiq.dto.CreditCardResponseDTO;
import com.creditiq.service.CreditCardService;

@RestController
@RequestMapping("/api/v1/credit-cards")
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

        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }
}