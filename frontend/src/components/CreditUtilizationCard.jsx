function CreditUtilizationCard({
                                   totalLimit,
                                   availableLimit,
                               }) {

    const safeTotalLimit = Number(totalLimit || 0)
    const safeAvailableLimit = Number(availableLimit || 0)

    const usedCredit =
        safeTotalLimit - safeAvailableLimit

    const utilization =
        safeTotalLimit > 0
            ? (usedCredit / safeTotalLimit) * 100
            : 0

    const displayUtilization =
        Math.max(0, utilization)

    let utilizationStatus = 'low'

    if (displayUtilization > 80) {
        utilizationStatus = 'high'
    } else if (displayUtilization > 30) {
        utilizationStatus = 'moderate'
    }

    return (
        <div className="dashboard-card utilization-card">

            {/* =========================
                Header
            ========================= */}

            <div className="dashboard-card-header">

                <div>

                    <p className="dashboard-card-label">
                        Credit Utilization
                    </p>

                    <h3 className="utilization-percentage">
                        {displayUtilization.toFixed(2)}%
                    </h3>

                </div>

            </div>


            {/* =========================
                Progress Bar
            ========================= */}

            <div
                className={`utilization-bar utilization-${utilizationStatus}`}
                aria-label={`Credit utilization ${displayUtilization.toFixed(2)} percent`}
            >

                <div
                    className="utilization-progress"
                    style={{
                        width: `${Math.min(
                            displayUtilization,
                            100
                        )}%`,
                    }}
                />

            </div>


            {/* =========================
                Details
            ========================= */}

            <div className="utilization-details">

                <span>
                    Used: ₹
                    {usedCredit.toLocaleString(
                        'en-IN',
                        {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                        }
                    )}
                </span>

                <span>
                    Limit: ₹
                    {safeTotalLimit.toLocaleString(
                        'en-IN',
                        {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                        }
                    )}
                </span>

            </div>

        </div>
    )
}

export default CreditUtilizationCard