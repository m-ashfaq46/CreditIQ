import { useEffect, useState } from 'react'
import api from '../api/api'

function Payments() {

    const [payments, setPayments] =
        useState([])

    const [loading, setLoading] =
        useState(true)

    const [error, setError] =
        useState('')

    /*
     * Temporary user ID.
     *
     * Later this will come from
     * the authenticated user.
     */
    const userId = 1


    // ==========================
    // Fetch Payments
    // ==========================

    async function fetchPayments() {

        try {

            setLoading(true)
            setError('')


            /*
             * First get all cards belonging
             * to the current user.
             */
            const cardsResponse =
                await api.get(
                    `/cards/user/${userId}`
                )

            const cards =
                cardsResponse.data


            /*
             * Create a card lookup.
             *
             * cardId → card information
             */
            const cardMap = new Map()

            cards.forEach((card) => {

                cardMap.set(
                    card.cardId,
                    card
                )

            })


            /*
             * Get statements for every card.
             */
            const statementResponses =
                await Promise.all(
                    cards.map((card) =>
                        api.get(
                            `/statements/card/${card.cardId}`
                        )
                    )
                )


            /*
             * Combine all statements.
             */
            const allStatements =
                statementResponses.flatMap(
                    (response) =>
                        response.data
                )


            /*
             * Create a statement lookup.
             *
             * statementId → statement information
             */
            const statementMap = new Map()

            allStatements.forEach(
                (statement) => {

                    statementMap.set(
                        statement.statementId,
                        statement
                    )

                }
            )


            /*
             * Get payments for every statement.
             */
            const paymentResponses =
                await Promise.all(
                    allStatements.map(
                        (statement) =>
                            api.get(
                                `/payments/statement/${statement.statementId}`
                            )
                    )
                )


            /*
             * Combine all payments.
             */
            const allPayments =
                paymentResponses.flatMap(
                    (response) =>
                        response.data
                )


            /*
             * Convert backend payment data
             * into a frontend-friendly structure.
             */
            const formattedPayments =
                allPayments.map(
                    (payment) => {

                        const statement =
                            statementMap.get(
                                payment.statementId
                            )


                        const card =
                            statement
                                ? cardMap.get(
                                    statement.cardId
                                )
                                : null


                        return {

                            paymentId:
                            payment.paymentId,

                            statementId:
                            payment.statementId,

                            cardName:
                                card
                                    ? card.cardName
                                    : 'Unknown Card',

                            paymentAmount:
                                Number(
                                    payment.paymentAmount
                                ),

                            paymentDate:
                            payment.paymentDate,

                            remarks:
                                payment.remarks ||
                                '-',

                            /*
                             * Store the statement month
                             * and year for display.
                             */
                            statementMonth:
                                statement
                                    ? statement.billingMonth
                                    : null,

                            statementYear:
                                statement
                                    ? statement.billingYear
                                    : null,

                        }

                    }
                )


            /*
             * Sort payments:
             *
             * newest payment date first.
             *
             * If two payments have the
             * same date, paymentId is used
             * as the secondary sort.
             */
            formattedPayments.sort(
                (a, b) => {

                    const dateDifference =
                        new Date(
                            b.paymentDate
                        ) -
                        new Date(
                            a.paymentDate
                        )


                    if (
                        dateDifference !== 0
                    ) {

                        return dateDifference

                    }


                    return (
                        b.paymentId -
                        a.paymentId
                    )

                }
            )


            setPayments(
                formattedPayments
            )

        } catch (error) {

            console.error(
                'Failed to fetch payments:',
                error
            )

            setError(
                'Unable to load payments. Please make sure the backend is running.'
            )

        } finally {

            setLoading(false)

        }
    }


    // ==========================
    // Initial Load
    // ==========================

    useEffect(() => {

        fetchPayments()

    }, [])


    // ==========================
    // Format Date
    // ==========================

    function formatDate(date) {

        if (!date) {

            return '-'

        }

        return new Date(
            date
        ).toLocaleDateString(
            'en-GB',
            {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
            }
        )

    }


    // ==========================
    // Format Currency
    // ==========================

    function formatCurrency(amount) {

        return `₹${Number(
            amount
        ).toLocaleString(
            'en-IN',
            {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
            }
        )}`

    }


    // ==========================
    // Format Statement
    // ==========================

    function formatStatement(
        month,
        year
    ) {

        if (
            !month ||
            !year
        ) {

            return 'Unknown Statement'

        }


        const statementDate =
            new Date(
                year,
                month - 1,
                1
            )


        const monthName =
            statementDate.toLocaleDateString(
                'en-US',
                {
                    month: 'long',
                }
            )


        return `${monthName} ${year} Statement`

    }


    // ==========================
    // Calculate Total
    // ==========================

    const totalPayments =
        payments.reduce(
            (total, payment) =>
                total +
                payment.paymentAmount,
            0
        )


    // ==========================
    // Render
    // ==========================

    return (

        <div className="payments-page">


            {/* ==========================
                Heading
            ========================== */}

            <div className="payments-heading">

                <h2>
                    Payments
                </h2>

                <p>
                    View your credit card payment history.
                </p>

            </div>


            {/* ==========================
                Summary
            ========================== */}

            {!loading &&
                !error && (

                    <div className="payments-summary">


                        <div className="summary-card">

                            <span>
                                Total Payments
                            </span>

                            <strong>
                                {payments.length}
                            </strong>

                            <p>
                                Payments recorded
                            </p>

                        </div>


                        <div className="summary-card">

                            <span>
                                Total Amount Paid
                            </span>

                            <strong>

                                {formatCurrency(
                                    totalPayments
                                )}

                            </strong>

                            <p>
                                Across all statements
                            </p>

                        </div>


                    </div>

                )}


            {/* ==========================
                Loading
            ========================== */}

            {loading && (

                <div className="dashboard-loading">

                    Loading payments...

                </div>

            )}


            {/* ==========================
                Error
            ========================== */}

            {error && (

                <div className="form-error">

                    {error}

                </div>

            )}


            {/* ==========================
                Empty State
            ========================== */}

            {!loading &&
                !error &&
                payments.length === 0 && (

                    <div className="payments-empty">

                        <h3>
                            No payments found
                        </h3>

                        <p>
                            Payments you make against
                            your credit card statements
                            will appear here.
                        </p>

                    </div>

                )}


            {/* ==========================
                Payment Table
            ========================== */}

            {!loading &&
                !error &&
                payments.length > 0 && (

                    <div className="payments-table-card">


                        <div className="payments-table-header">

                            <div>

                                <h3>
                                    Payment History
                                </h3>

                                <p>
                                    Latest payments are
                                    shown first.
                                </p>

                            </div>

                        </div>


                        <div className="payments-table-wrapper">

                            <table className="payments-table">

                                <thead>

                                <tr>

                                    <th>
                                        DATE
                                    </th>

                                    <th>
                                        CARD
                                    </th>

                                    <th>
                                        STATEMENT
                                    </th>

                                    <th>
                                        AMOUNT
                                    </th>

                                    <th>
                                        REMARKS
                                    </th>

                                </tr>

                                </thead>


                                <tbody>

                                {payments.map(
                                    (payment) => (

                                        <tr
                                            key={
                                                payment.paymentId
                                            }
                                        >

                                            <td>

                                                {
                                                    formatDate(
                                                        payment.paymentDate
                                                    )
                                                }

                                            </td>


                                            <td>

                                                <strong>

                                                    {
                                                        payment.cardName
                                                    }

                                                </strong>

                                            </td>


                                            <td>

                                                {
                                                    formatStatement(
                                                        payment.statementMonth,
                                                        payment.statementYear
                                                    )
                                                }

                                            </td>


                                            <td>

                                                <strong>

                                                    {
                                                        formatCurrency(
                                                            payment.paymentAmount
                                                        )
                                                    }

                                                </strong>

                                            </td>


                                            <td>

                                                {
                                                    payment.remarks
                                                }

                                            </td>

                                        </tr>

                                    )
                                )}

                                </tbody>

                            </table>

                        </div>

                    </div>

                )}

        </div>

    )
}

export default Payments