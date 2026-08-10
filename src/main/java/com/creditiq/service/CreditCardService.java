package com.creditiq.service;

import com.creditiq.dto.CreateCreditCardRequestDTO;
import com.creditiq.dto.CreditCardResponseDTO;

import java.util.List;

public interface CreditCardService {

    CreditCardResponseDTO createCreditCard(
            CreateCreditCardRequestDTO request);

    CreditCardResponseDTO getCreditCardById(Long cardId);

    List<CreditCardResponseDTO> getCardsByUserId(Long userId);

    CreditCardResponseDTO updateCreditCard(
            Long cardId,
            CreateCreditCardRequestDTO request);

    void deleteCreditCard(Long cardId);
}