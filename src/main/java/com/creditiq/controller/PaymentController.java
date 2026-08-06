package com.creditiq.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.creditiq.dto.CreatePaymentRequestDTO;
import com.creditiq.dto.PaymentResponseDTO;
import com.creditiq.service.PaymentService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/payments")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(
            PaymentService paymentService) {

        this.paymentService = paymentService;
    }

    @PostMapping
    public ResponseEntity<PaymentResponseDTO> makePayment(
            @Valid @RequestBody CreatePaymentRequestDTO request) {

        PaymentResponseDTO response =
                paymentService.makePayment(request);

        return new ResponseEntity<>(
                response,
                HttpStatus.CREATED);
    }

    @GetMapping("/statement/{statementId}")
    public ResponseEntity<List<PaymentResponseDTO>>
    getPaymentsByStatement(
            @PathVariable Long statementId) {

        return ResponseEntity.ok(
                paymentService.getPaymentsByStatement(
                        statementId));
    }

}