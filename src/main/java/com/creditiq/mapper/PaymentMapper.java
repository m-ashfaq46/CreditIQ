package com.creditiq.mapper;

import org.springframework.stereotype.Component;

import com.creditiq.dto.CreatePaymentRequestDTO;
import com.creditiq.dto.PaymentResponseDTO;
import com.creditiq.entity.CardPayment;

@Component
public class PaymentMapper {

    public CardPayment toEntity(CreatePaymentRequestDTO dto) {

        return CardPayment.builder()
                .paymentAmount(dto.getPaymentAmount())
                .paymentDate(dto.getPaymentDate())
                .remarks(dto.getRemarks())
                .build();

    }

    public PaymentResponseDTO toResponseDTO(CardPayment payment) {

        return PaymentResponseDTO.builder()
                .paymentId(payment.getPaymentId())
                .statementId(payment.getStatement().getStatementId())
                .paymentAmount(payment.getPaymentAmount())
                .paymentDate(payment.getPaymentDate())
                .remarks(payment.getRemarks())
                .build();

    }

}