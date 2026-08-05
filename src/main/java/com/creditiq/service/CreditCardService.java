package com.creditiq.service;

import com.creditiq.dto.CreateCreditCardRequestDTO;
import com.creditiq.dto.CreditCardResponseDTO;

public interface CreditCardService {

    CreditCardResponseDTO createCreditCard(CreateCreditCardRequestDTO request);

}