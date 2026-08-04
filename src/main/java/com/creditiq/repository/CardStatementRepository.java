package com.creditiq.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.creditiq.entity.CardStatement;

@Repository
public interface CardStatementRepository extends JpaRepository<CardStatement, Long> {

}