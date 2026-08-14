function RewardSummaryCard({ rewardQuantity, rewardValue }) {
    return (
        <div className="dashboard-card reward-card">
            <div className="dashboard-card-header">
                <div>
                    <p className="dashboard-card-label">Rewards</p>
                    <h3>{rewardQuantity} Reward Units</h3>
                </div>
            </div>

            <div className="reward-value">
                ₹{rewardValue.toLocaleString('en-IN', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
            })}
            </div>

            <p className="reward-description">
                Current monetary value of accumulated rewards
            </p>
        </div>
    )
}

export default RewardSummaryCard