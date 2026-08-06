package com.creditiq.service;

import com.creditiq.entity.CardStatement;
import com.creditiq.entity.CardTransaction;

public interface StatementService {

    CardStatement updateStatement(CardTransaction transaction);
    CardStatement closeStatement(Long statementId);

}