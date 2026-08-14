function CreditUtilizationCard({ totalLimit, availableLimit }) {
    const usedCredit = totalLimit - availableLimit

    const utilization =
        totalLimit > 0
            ? (usedCredit / totalLimit) * 100
            : 0

    return (
        <div className="dashboard-card utilization-card">
            <div className="dashboard-card-header">
                <div>
                    <p className="dashboard-card-label">Credit Utilization</p>
                    <h3>{utilization.toFixed(2)}%</h3>
                </div>
            </div>

            <div className="utilization-bar">
                <div
                    className="utilization-progress"
                    style={{ width: `${Math.min(utilization, 100)}%` }}
                />
            </div>

            <div className="utilization-details">
                <span>Used: ₹{usedCredit.toLocaleString('en-IN')}</span>
                <span>
          Limit: ₹{totalLimit.toLocaleString('en-IN')}
        </span>
            </div>
        </div>
    )
}

export default CreditUtilizationCard