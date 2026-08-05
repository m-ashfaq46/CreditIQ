package com.creditiq.entity;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import com.creditiq.enums.CalculationType;

import com.creditiq.enums.EligibleSpendMode;

import jakarta.persistence.*;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder

@Entity
@Table(name = "reward_rule")
public class RewardRule {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "rule_id")
    private Long ruleId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "program_id", nullable = false)
    private RewardProgram rewardProgram;

    @Column(name = "merchant_pattern")
    private String merchantPattern;

    @Column(name = "category")
    private String category;

    @Enumerated(EnumType.STRING)
    @Column(name = "calculation_type", nullable = false)
    private CalculationType calculationType;

    @Column(name = "reward_rate", precision = 8, scale = 2)
    private BigDecimal rewardRate;

    @Column(name = "spend_unit", precision = 10, scale = 2)
    private BigDecimal spendUnit;

    @Enumerated(EnumType.STRING)
    @Column(name = "eligible_spend_mode", nullable = false)
    private EligibleSpendMode eligibleSpendMode;

    @Column(name = "minimum_spend", precision = 10, scale = 2)
    private BigDecimal minimumSpend;

    @Column(name = "reward_value", precision = 10, scale = 2)
    private BigDecimal rewardValue;

    @Column(name = "maximum_reward", precision = 10, scale = 2)
    private BigDecimal maximumReward;

    @Column(name = "priority")
    private Integer priority;

    @Column(name = "is_active")
    private Boolean isActive;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}