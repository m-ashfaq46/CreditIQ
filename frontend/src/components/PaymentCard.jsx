function PaymentCard({
                         paymentId,
                         statementId,
                         paymentAmount,
                         paymentDate,
                         remarks,
                     }) {
    return (
        <div className="payment-card">
            <div className="payment-card-header">
                <div>
                    <p className="payment-card-label">
                        Payment #{paymentId}
                    </p>

                    <h3>Credit Card Payment</h3>
                </div>

                <span className="payment-badge">
          PAYMENT
        </span>
            </div>

            <div className="payment-card-details">
                <div>
                    <span>Payment amount</span>

                    <strong>
                        ₹
                        {paymentAmount.toLocaleString('en-IN', {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                        })}
                    </strong>
                </div>

                <div>
                    <span>Payment date</span>

                    <strong>{paymentDate}</strong>
                </div>

                <div>
                    <span>Statement</span>

                    <strong>#{statementId}</strong>
                </div>
            </div>

            <div className="payment-card-remarks">
                <span>Remarks</span>

                <p>{remarks}</p>
            </div>
        </div>
    )
}

export default PaymentCard