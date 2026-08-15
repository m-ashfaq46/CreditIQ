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
        Number(totalAmount || 0) -
        Number(paidAmount || 0)


    function formatCurrency(value) {

        return Number(value || 0).toLocaleString(
            'en-IN',
            {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
            }
        )

    }


    const normalizedPaymentStatus =
        String(
            paymentStatus || ''
        ).toLowerCase()


    const normalizedStatementStatus =
        String(
            status || ''
        ).toLowerCase()


    const isUnpaid =
        normalizedPaymentStatus === 'unpaid'


    const isPartial =
        normalizedPaymentStatus === 'partial'


    return (

        <div
            className={
                `statement-card ${
                    isUnpaid
                        ? 'statement-card-unpaid'
                        : ''
                }`
            }
        >

            {/* ==========================
                Header
            ========================== */}

            <div className="statement-card-header">

                <div className="statement-card-title">

                    <p className="statement-card-label">
                        {cardName}
                    </p>

                    <h3>
                        Credit Card Statement
                    </h3>

                </div>


                <span
                    className={
                        `statement-status ${normalizedStatementStatus}`
                    }
                >
                    {status}
                </span>

            </div>


            {/* ==========================
                Statement Period
            ========================== */}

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

                    <strong
                        className={
                            isUnpaid
                                ? 'statement-due-date-warning'
                                : ''
                        }
                    >
                        {dueDate}
                    </strong>

                </div>

            </div>


            {/* ==========================
                Statement Amounts
            ========================== */}

            <div className="statement-amounts">

                <div>

                    <span>
                        Total amount
                    </span>

                    <strong>
                        ₹{formatCurrency(
                        totalAmount
                    )}
                    </strong>

                </div>


                <div>

                    <span>
                        Paid amount
                    </span>

                    <strong>
                        ₹{formatCurrency(
                        paidAmount
                    )}
                    </strong>

                </div>


                <div>

                    <span>
                        Outstanding
                    </span>

                    <strong
                        className={
                            isUnpaid
                                ? 'outstanding-unpaid'
                                : isPartial
                                    ? 'outstanding-partial'
                                    : ''
                        }
                    >
                        ₹{formatCurrency(
                        outstandingAmount
                    )}
                    </strong>

                </div>

            </div>


            {/* ==========================
                Payment Status
            ========================== */}

            <div className="statement-payment-status">

                <span>
                    Payment status
                </span>


                <strong
                    className={
                        `payment-status ${normalizedPaymentStatus}`
                    }
                >
                    {paymentStatus}
                </strong>

            </div>


            {/* ==========================
                Actions
            ========================== */}

            <StatementActions

                statementId={
                    statementId
                }

                paymentStatus={
                    paymentStatus
                }

                status={
                    status
                }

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