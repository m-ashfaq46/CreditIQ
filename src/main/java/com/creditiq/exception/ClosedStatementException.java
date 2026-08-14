package com.creditiq.exception;

public class ClosedStatementException extends RuntimeException {

    public ClosedStatementException(String message) {
        super(message);
    }
}