package com.creditiq.service;

import java.util.List;

import com.creditiq.dto.CreatePaymentRequestDTO;
import com.creditiq.dto.PaymentResponseDTO;

public interface PaymentService {

    PaymentResponseDTO makePayment(
            CreatePaymentRequestDTO request);

    List<PaymentResponseDTO> getPaymentsByStatement(
            Long statementId);

}