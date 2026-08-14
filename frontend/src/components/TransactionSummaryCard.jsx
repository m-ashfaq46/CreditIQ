function TransactionSummaryCard({ title, value, description }) {
    return (
        <div className="transaction-summary-card">
            <p className="transaction-summary-label">
                {title}
            </p>

            <h3>{value}</h3>

            <p className="transaction-summary-description">
                {description}
            </p>
        </div>
    )
}

export default TransactionSummaryCard