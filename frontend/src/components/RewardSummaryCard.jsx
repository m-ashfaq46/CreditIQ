function RewardSummaryCard({ rewardBalances, rewardValue }) {

    const rewardModeLabels = {
        CASHBACK: 'Cashback',
        REWARD_POINTS: 'Reward Points',
        NOVIO_COINS: 'Novio Coins',
    }

    const rewardModes = [
        'CASHBACK',
        'REWARD_POINTS',
        'NOVIO_COINS',
    ]

    function formatNumber(value) {
        return Number(value || 0).toLocaleString(
            'en-IN',
            {
                minimumFractionDigits: 0,
                maximumFractionDigits: 2,
            }
        )
    }

    function formatCurrency(value) {
        return Number(value || 0).toLocaleString(
            'en-IN',
            {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
            }
        )
    }

    return (
        <div className="dashboard-card reward-card">

            {/* =========================
                Header
            ========================= */}

            <div className="dashboard-card-header">

                <div>

                    <p className="dashboard-card-label">
                        Rewards
                    </p>

                    <h3 className="reward-total-value">
                        ₹{formatCurrency(rewardValue)}
                    </h3>

                </div>

            </div>


            {/* =========================
                Reward Breakdown
            ========================= */}

            <div className="reward-breakdown">

                {rewardModes.map((mode) => {

                    const balance =
                        rewardBalances?.[mode] || {
                            quantity: 0,
                            monetaryValue: 0,
                        }

                    return (
                        <div
                            className="reward-breakdown-item"
                            key={mode}
                        >

                            <span className="reward-mode-label">
                                {rewardModeLabels[mode]}
                            </span>

                            <strong className="reward-quantity">
                                {formatNumber(
                                    balance.quantity
                                )}
                            </strong>

                            <span className="reward-mode-value">
                                ₹{formatCurrency(
                                balance.monetaryValue
                            )}
                            </span>

                        </div>
                    )
                })}

            </div>


            {/* =========================
                Description
            ========================= */}

            <p className="reward-description">
                Total monetary value of accumulated rewards
            </p>

        </div>
    )
}

export default RewardSummaryCard