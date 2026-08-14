function StatementActions({
                              statementId,
                              paymentStatus,
                              status,
                              onViewTransactions,
                              onMakePayment,
                              onCloseStatement,
                          }) {
    const canMakePayment =
        paymentStatus !== 'PAID'

    const canCloseStatement =
        status === 'OPEN'

    function handleViewTransactions() {
        if (onViewTransactions) {
            onViewTransactions(statementId)
        }
    }

    function handleMakePayment() {
        if (onMakePayment) {
            onMakePayment(statementId)
        }
    }

    function handleCloseStatement() {
        if (onCloseStatement) {
            onCloseStatement(statementId)
        }
    }

    return (
        <div className="statement-actions">

            <button
                type="button"
                className="statement-action-button secondary"
                onClick={handleViewTransactions}
            >
                View Transactions
            </button>

            {canMakePayment && (
                <button
                    type="button"
                    className="statement-action-button primary"
                    onClick={handleMakePayment}
                >
                    Make Payment
                </button>
            )}

            {canCloseStatement && (
                <button
                    type="button"
                    className="statement-action-button secondary"
                    onClick={handleCloseStatement}
                >
                    Close Statement
                </button>
            )}

        </div>
    )
}

export default StatementActions