package com.creditiq.exception;

public class PaymentExceededException extends RuntimeException {

    public PaymentExceededException() {

        super("Payment exceeds billed amount.");

    }

}