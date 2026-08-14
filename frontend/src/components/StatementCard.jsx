import StatementActions from './StatementActions'

function StatementCard({
                           statementId,
                           cardName,
                           statementDate,
                           dueDate,
                           totalAmount,
                           paidAmount,
                           paymentStatus,
                           status,
                           onViewTransactions,
                           onMakePayment,
                           onCloseStatement,
                       }) {
    const outstandingAmount =
        totalAmount - paidAmount

    return (
        <div className="statement-card">

            <div className="statement-card-header">

                <div>
                    <p className="statement-card-label">
                        {cardName}
                    </p>

                    <h3>
                        Credit Card Statement
                    </h3>
                </div>

                <span
                    className={`statement-status ${status.toLowerCase()}`}
                >
                    {status}
                </span>

            </div>

            <div className="statement-period">

                <div>
                    <span>
                        Statement date
                    </span>

                    <strong>
                        {statementDate}
                    </strong>
                </div>

                <div>
                    <span>
                        Due date
                    </span>

                    <strong>
                        {dueDate}
                    </strong>
                </div>

            </div>

            <div className="statement-amounts">

                <div>
                    <span>
                        Total amount
                    </span>

                    <strong>
                        ₹
                        {totalAmount.toLocaleString(
                            'en-IN',
                            {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                            }
                        )}
                    </strong>
                </div>

                <div>
                    <span>
                        Paid amount
                    </span>

                    <strong>
                        ₹
                        {paidAmount.toLocaleString(
                            'en-IN',
                            {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                            }
                        )}
                    </strong>
                </div>

                <div>
                    <span>
                        Outstanding
                    </span>

                    <strong>
                        ₹
                        {outstandingAmount.toLocaleString(
                            'en-IN',
                            {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                            }
                        )}
                    </strong>
                </div>

            </div>

            <div className="statement-payment-status">

                <span>
                    Payment status
                </span>

                <strong
                    className={`payment-status ${paymentStatus.toLowerCase()}`}
                >
                    {paymentStatus}
                </strong>

            </div>

            <StatementActions
                statementId={statementId}
                paymentStatus={paymentStatus}
                status={status}
                onViewTransactions={
                    onViewTransactions
                }
                onMakePayment={
                    onMakePayment
                }
                onCloseStatement={
                    onCloseStatement
                }
            />

        </div>
    )
}

export default StatementCard