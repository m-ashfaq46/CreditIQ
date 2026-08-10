package com.creditiq.service.impl;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.stereotype.Service;

import com.creditiq.dto.CreatePaymentRequestDTO;
import com.creditiq.dto.PaymentResponseDTO;
import com.creditiq.entity.CardPayment;
import com.creditiq.entity.CardStatement;
import com.creditiq.entity.CreditCard;
import com.creditiq.enums.PaymentStatus;
import com.creditiq.mapper.PaymentMapper;
import com.creditiq.repository.CardPaymentRepository;
import com.creditiq.repository.CardStatementRepository;
import com.creditiq.repository.CreditCardRepository;
import com.creditiq.service.PaymentService;

import org.springframework.transaction.annotation.Transactional;

import com.creditiq.exception.StatementNotFoundException;

import com.creditiq.exception.PaymentExceededException;

@Service
public class PaymentServiceImpl implements PaymentService {

    private final CardPaymentRepository paymentRepository;
    private final CardStatementRepository statementRepository;
    private final CreditCardRepository creditCardRepository;
    private final PaymentMapper paymentMapper;

    public PaymentServiceImpl(
            CardPaymentRepository paymentRepository,
            CardStatementRepository statementRepository,
            CreditCardRepository creditCardRepository,
            PaymentMapper paymentMapper) {

        this.paymentRepository = paymentRepository;
        this.statementRepository = statementRepository;
        this.creditCardRepository = creditCardRepository;
        this.paymentMapper = paymentMapper;
    }

    @Override
    @Transactional
    public PaymentResponseDTO makePayment(
            CreatePaymentRequestDTO request) {

        CardStatement statement = statementRepository.findById(
                        request.getStatementId())
                .orElseThrow(() ->
                        new StatementNotFoundException(request.getStatementId()));

        CreditCard creditCard = statement.getCreditCard();

        BigDecimal totalAfterPayment =
                statement.getAmountPaid()
                        .add(request.getPaymentAmount());

        if (totalAfterPayment.compareTo(statement.getBilledAmount()) > 0) {
            throw new PaymentExceededException();
        }

        CardPayment payment = paymentMapper.toEntity(request);

        payment.setStatement(statement);
        payment.setCreditCard(creditCard);

        statement.setAmountPaid(totalAfterPayment);

        statement.setPaymentDate(request.getPaymentDate());

        if (statement.getAmountPaid()
                .compareTo(statement.getBilledAmount()) >= 0) {

            statement.setPaymentStatus(PaymentStatus.PAID);

        } else if (statement.getAmountPaid()
                .compareTo(BigDecimal.ZERO) > 0) {

            statement.setPaymentStatus(PaymentStatus.PARTIALLY_PAID);
        }

        if (statement.getAmountPaid()
                .compareTo(statement.getBilledAmount()) >= 0) {

            statement.setPaymentStatus(PaymentStatus.PAID);

        } else if (statement.getAmountPaid()
                .compareTo(BigDecimal.ZERO) > 0) {

            statement.setPaymentStatus(PaymentStatus.PARTIALLY_PAID);
        }

        creditCard.setAvailableLimit(
                creditCard.getAvailableLimit()
                        .add(request.getPaymentAmount()));

        statementRepository.save(statement);
        creditCardRepository.save(creditCard);

        CardPayment savedPayment =
                paymentRepository.save(payment);

        return paymentMapper.toResponseDTO(savedPayment);
    }

    @Override
    public List<PaymentResponseDTO> getPaymentsByStatement(
            Long statementId) {

        return paymentRepository.findByStatementStatementId(statementId)
                .stream()
                .map(paymentMapper::toResponseDTO)
                .toList();
    }

}