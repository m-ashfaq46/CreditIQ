function CreditCardCard({
                            bankName,
                            cardName,
                            totalLimit,
                            availableLimit,
                            rewardQuantity,
                            rewardValue,
                            statementDate,
                            dueDate,
                        }) {
    const usedCredit = totalLimit - availableLimit

    const utilization =
        totalLimit > 0
            ? (usedCredit / totalLimit) * 100
            : 0

    return (
        <div className="credit-card-card">
            <div className="credit-card-header">
                <div>
                    <p className="credit-card-bank">{bankName}</p>
                    <h3>{cardName}</h3>
                </div>

                <span className="card-status">Active</span>
            </div>

            <div className="credit-card-limits">
                <div>
                    <span className="credit-card-label">Credit Limit</span>
                    <strong>
                        ₹{totalLimit.toLocaleString('en-IN')}
                    </strong>
                </div>

                <div>
          <span className="credit-card-label">
            Available Credit
          </span>
                    <strong>
                        ₹{availableLimit.toLocaleString('en-IN')}
                    </strong>
                </div>
            </div>

            <div className="card-utilization">
                <div className="card-utilization-header">
                    <span>Credit Utilization</span>
                    <strong>{utilization.toFixed(2)}%</strong>
                </div>

                <div className="card-utilization-bar">
                    <div
                        className="card-utilization-progress"
                        style={{
                            width: `${Math.min(utilization, 100)}%`,
                        }}
                    />
                </div>
            </div>

            <div className="credit-card-details">
                <div>
                    <span>Rewards</span>
                    <strong>{rewardQuantity}</strong>
                </div>

                <div>
                    <span>Reward value</span>
                    <strong>
                        ₹{rewardValue.toLocaleString('en-IN', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                    })}
                    </strong>
                </div>

                <div>
                    <span>Statement date</span>
                    <strong>{statementDate}</strong>
                </div>

                <div>
                    <span>Due date</span>
                    <strong>{dueDate}</strong>
                </div>
            </div>
        </div>
    )
}

export default CreditCardCard

