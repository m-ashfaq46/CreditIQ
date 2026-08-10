package com.creditiq.service.impl;

import org.springframework.stereotype.Service;

import com.creditiq.dto.CreateCreditCardRequestDTO;
import com.creditiq.dto.CreditCardResponseDTO;
import com.creditiq.entity.CreditCard;
import com.creditiq.entity.User;
import com.creditiq.mapper.CreditCardMapper;
import com.creditiq.repository.CreditCardRepository;
import com.creditiq.repository.UserRepository;
import com.creditiq.service.CreditCardService;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CreditCardServiceImpl implements CreditCardService {

    private final CreditCardRepository creditCardRepository;
    private final UserRepository userRepository;
    private final CreditCardMapper creditCardMapper;

    public CreditCardServiceImpl(
            CreditCardRepository creditCardRepository,
            UserRepository userRepository,
            CreditCardMapper creditCardMapper) {

        this.creditCardRepository = creditCardRepository;
        this.userRepository = userRepository;
        this.creditCardMapper = creditCardMapper;
    }

    @Override
    public CreditCardResponseDTO createCreditCard(
            CreateCreditCardRequestDTO request) {

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found."));

        CreditCard creditCard = creditCardMapper.toEntity(request);

        creditCard.setUser(user);

        CreditCard savedCard =
                creditCardRepository.save(creditCard);

        return creditCardMapper.toResponseDTO(savedCard);
    }

    @Override
    public CreditCardResponseDTO getCreditCardById(Long cardId) {

        CreditCard creditCard = creditCardRepository.findById(cardId)
                .orElseThrow(() ->
                        new RuntimeException("Credit Card not found."));

        return creditCardMapper.toResponseDTO(creditCard);
    }

    @Override
    public List<CreditCardResponseDTO> getCardsByUserId(Long userId) {

        List<CreditCard> cards =
                creditCardRepository.findByUserUserId(userId);

        return cards.stream()
                .map(creditCardMapper::toResponseDTO)
                .collect(Collectors.toList());
    }

    @Override
    public CreditCardResponseDTO updateCreditCard(
            Long cardId,
            CreateCreditCardRequestDTO request) {

        CreditCard creditCard =
                creditCardRepository.findById(cardId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Credit Card not found."));

        creditCard.setBankName(request.getBankName());
        creditCard.setCardName(request.getCardName());
        creditCard.setTotalLimit(request.getTotalLimit());
        creditCard.setStatementDate(request.getStatementDate());
        creditCard.setDueDate(request.getDueDate());
        creditCard.setAnnualFee(request.getAnnualFee());
        creditCard.setFeeWaiverTarget(request.getFeeWaiverTarget());

        CreditCard updatedCard =
                creditCardRepository.save(creditCard);

        return creditCardMapper.toResponseDTO(updatedCard);
    }

    @Override
    public void deleteCreditCard(Long cardId) {

        CreditCard creditCard =
                creditCardRepository.findById(cardId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Credit Card not found."));

        creditCardRepository.delete(creditCard);
    }
}