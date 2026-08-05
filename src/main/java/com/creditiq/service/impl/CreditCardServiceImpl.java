package com.creditiq.service.impl;

import org.springframework.stereotype.Service;

import com.creditiq.dto.CreateCreditCardRequestDTO;
import com.creditiq.dto.CreditCardResponseDTO;
import com.creditiq.entity.CreditCard;
import com.creditiq.mapper.CreditCardMapper;
import com.creditiq.repository.CreditCardRepository;
import com.creditiq.service.CreditCardService;

@Service
public class CreditCardServiceImpl implements CreditCardService {

    private final CreditCardRepository creditCardRepository;
    private final CreditCardMapper creditCardMapper;

    public CreditCardServiceImpl(CreditCardRepository creditCardRepository,
                                 CreditCardMapper creditCardMapper) {

        this.creditCardRepository = creditCardRepository;
        this.creditCardMapper = creditCardMapper;
    }

    @Override
    public CreditCardResponseDTO createCreditCard(CreateCreditCardRequestDTO request) {

        CreditCard creditCard = creditCardMapper.toEntity(request);

        CreditCard savedCard = creditCardRepository.save(creditCard);

        return creditCardMapper.toResponseDTO(savedCard);
    }
}