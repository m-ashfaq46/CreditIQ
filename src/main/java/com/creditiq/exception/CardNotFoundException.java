package com.creditiq.exception;

public class CardNotFoundException extends RuntimeException {

    public CardNotFoundException(Long cardId) {

        super("Credit card not found with ID: " + cardId);

    }

}