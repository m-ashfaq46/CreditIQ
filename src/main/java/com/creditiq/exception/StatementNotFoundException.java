package com.creditiq.exception;

public class StatementNotFoundException extends RuntimeException {

    public StatementNotFoundException(Long statementId) {

        super("Statement not found with ID: " + statementId);

    }

}