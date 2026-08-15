import { useEffect, useState } from 'react'
import StatementCard from '../components/StatementCard'
import AddPaymentForm from '../components/AddPaymentForm'
import api from '../api/api'


function Statements() {

    const [showPaymentForm, setShowPaymentForm] =
        useState(false)

    const [selectedStatementId, setSelectedStatementId] =
        useState('')

    const [statements, setStatements] =
        useState([])

    const [loading, setLoading] =
        useState(true)

    const [error, setError] =
        useState('')


    // ==========================
    // View Transactions State
    // ==========================

    const [showTransactions, setShowTransactions] =
        useState(false)

    const [selectedStatement, setSelectedStatement] =
        useState(null)

    const [transactions, setTransactions] =
        useState([])

    const [transactionsLoading, setTransactionsLoading] =
        useState(false)

    const [transactionsError, setTransactionsError] =
        useState('')


    /*
     * Temporary user ID.
     *
     * Later this will come from
     * the authenticated user.
     */

    const userId = 1


    // ==========================
    // Fetch Statements
    // ==========================

    async function fetchStatements() {

        try {

            setLoading(true)
            setError('')


            /*
             * Get all cards belonging
             * to the current user.
             */

            const cardsResponse =
                await api.get(
                    `/cards/user/${userId}`
                )


            const cards =
                cardsResponse.data || []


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
             * Combine all statement responses.
             */

            const allStatements =
                statementResponses.flatMap(
                    (response) =>
                        response.data || []
                )


            /*
             * Create card lookup.
             */

            const cardMap = new Map()


            cards.forEach((card) => {

                cardMap.set(
                    card.cardId,
                    card
                )

            })


            /*
             * Convert backend statements
             * into the format expected
             * by StatementCard.
             */

            const formattedStatements =
                allStatements.map(
                    (statement) => {

                        const card =
                            cardMap.get(
                                statement.cardId
                            )


                        return {

                            statementId:
                            statement.statementId,

                            cardId:
                            statement.cardId,

                            cardName:
                                card
                                    ? card.cardName
                                    : `Card #${statement.cardId}`,

                            statementDate:
                                new Date(
                                    statement.billingPeriodStart
                                ).toLocaleDateString(
                                    'en-GB',
                                    {
                                        day: '2-digit',
                                        month: 'short',
                                        year: 'numeric',
                                    }
                                ),

                            dueDate:
                                new Date(
                                    statement.billingYear,
                                    statement.billingMonth - 1,
                                    statement.dueDate
                                ).toLocaleDateString(
                                    'en-GB',
                                    {
                                        day: '2-digit',
                                        month: 'short',
                                        year: 'numeric',
                                    }
                                ),

                            totalAmount:
                                Number(
                                    statement.billedAmount || 0
                                ),

                            paidAmount:
                                Number(
                                    statement.amountPaid || 0
                                ),

                            paymentStatus:
                                statement.paymentStatus ===
                                'PARTIALLY_PAID'
                                    ? 'PARTIAL'
                                    : statement.paymentStatus,

                            status:
                            statement.statementStatus,
                        }

                    }
                )


            /*
             * Sort statements:
             * newest billing period first.
             */

            formattedStatements.sort(
                (a, b) => {

                    const statementA =
                        allStatements.find(
                            (statement) =>
                                statement.statementId ===
                                a.statementId
                        )


                    const statementB =
                        allStatements.find(
                            (statement) =>
                                statement.statementId ===
                                b.statementId
                        )


                    if (
                        statementA.billingYear !==
                        statementB.billingYear
                    ) {

                        return (
                            statementB.billingYear -
                            statementA.billingYear
                        )

                    }


                    return (
                        statementB.billingMonth -
                        statementA.billingMonth
                    )

                }
            )


            setStatements(
                formattedStatements
            )

        } catch (error) {

            console.error(
                'Failed to fetch statements:',
                error
            )


            setError(
                'Unable to load statements. Please make sure the backend is running.'
            )

        } finally {

            setLoading(false)

        }

    }


    // ==========================
    // Initial Load
    // ==========================

    useEffect(() => {

        fetchStatements()

    }, [])


    // ==========================
    // Make Payment
    // ==========================

    function handleMakePayment(
        statementId
    ) {

        console.log(
            'MAKE PAYMENT CLICKED:',
            statementId
        )

        setSelectedStatementId(
            String(statementId)
        )

        setShowPaymentForm(true)

    }


    function handleCancelPayment() {

        setShowPaymentForm(false)

        setSelectedStatementId('')

    }

    async function handlePaymentSuccess() {
        setShowPaymentForm(false)
        setSelectedStatementId(null)

        await loadStatements()
    }


    // ==========================
    // Close Statement
    // ==========================

    async function handleCloseStatement(
        statementId
    ) {

        const confirmed =
            window.confirm(
                `Are you sure you want to close Statement #${statementId}?`
            )


        if (!confirmed) {

            return

        }


        try {

            await api.post(
                `/statements/${statementId}/close`
            )


            await fetchStatements()

        } catch (error) {

            console.error(
                'Failed to close statement:',
                error
            )


            const message =
                error.response?.data?.message ||
                'Unable to close statement.'


            alert(message)

        }

    }


    // ==========================
    // View Transactions
    // ==========================

    async function handleViewTransactions(
        statementId
    ) {

        /*
         * Find the statement that
         * the user clicked.
         */

        const statement =
            statements.find(
                (item) =>
                    item.statementId ===
                    statementId
            )


        if (!statement) {

            return

        }


        setSelectedStatement(
            statement
        )


        setTransactions([])

        setTransactionsError('')

        setShowTransactions(true)

        setTransactionsLoading(true)


        try {

            const response =
                await api.get(
                    `/transactions/statement/${statementId}`
                )


            /*
             * Sort transactions:
             * newest transaction date first.
             *
             * If two transactions have
             * the same date, createdAt
             * is used as the secondary sort.
             */

            const sortedTransactions =
                [...response.data].sort(
                    (a, b) => {

                        const dateDifference =
                            new Date(
                                b.transactionDate
                            ) -
                            new Date(
                                a.transactionDate
                            )


                        if (
                            dateDifference !== 0
                        ) {

                            return dateDifference

                        }


                        return (
                            new Date(
                                b.createdAt
                            ) -
                            new Date(
                                a.createdAt
                            )
                        )

                    }
                )


            setTransactions(
                sortedTransactions
            )

        } catch (error) {

            console.error(
                'Failed to fetch statement transactions:',
                error
            )


            const message =
                error.response?.data?.message ||
                'Unable to load transactions.'


            setTransactionsError(
                message
            )

        } finally {

            setTransactionsLoading(false)

        }

    }


    function handleCloseTransactions() {

        setShowTransactions(false)

        setSelectedStatement(null)

        setTransactions([])

        setTransactionsError('')

    }


    // ==========================
    // Render
    // ==========================

    return (

        <div className="statements-page">


            <div className="statements-heading">

                <h2>
                    Statements
                </h2>

                <p>
                    View and monitor your credit card statements.
                </p>

            </div>


            {/* ==========================
                Payment Form
            ========================== */}

            {showPaymentForm && (
                <div className="payment-modal-overlay">
                    <div className="payment-modal">
                        <AddPaymentForm
                            statements={statements}
                            selectedStatementId={selectedStatementId}
                            onCancel={handleCancelPayment}
                            onSuccess={handlePaymentSuccess}
                        />
                    </div>
                </div>
            )}


            {/* ==========================
                Loading
            ========================== */}

            {loading && (

                <div className="dashboard-loading">

                    Loading statements...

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
                No Statements
            ========================== */}

            {!loading &&
                !error &&
                statements.length === 0 && (

                    <div className="dashboard-loading">

                        No statements found.

                    </div>

                )}


            {/* ==========================
                Statement Cards
            ========================== */}

            {!loading &&
                statements.length > 0 && (

                    <div className="statements-grid">

                        {statements.map(
                            (statement) => (

                                <StatementCard

                                    key={
                                        statement.statementId
                                    }

                                    {...statement}

                                    onViewTransactions={
                                        handleViewTransactions
                                    }

                                    onMakePayment={
                                        handleMakePayment
                                    }

                                    onCloseStatement={
                                        handleCloseStatement
                                    }

                                />

                            )
                        )}

                    </div>

                )}


            {/* ==========================
                Transactions Modal
            ========================== */}

            {showTransactions && (

                <div className="transaction-modal-overlay">

                    <div className="transaction-modal">


                        <div className="transaction-modal-header">

                            <div>

                                <h3>
                                    Statement Transactions
                                </h3>


                                {selectedStatement && (

                                    <p>

                                        Statement #
                                        {
                                            selectedStatement.statementId
                                        }

                                        {' — '}

                                        {
                                            selectedStatement.cardName
                                        }

                                    </p>

                                )}

                            </div>


                            <button
                                type="button"
                                className="form-close-button"
                                onClick={
                                    handleCloseTransactions
                                }
                            >
                                ×
                            </button>

                        </div>


                        {/* Loading */}

                        {transactionsLoading && (

                            <div className="dashboard-loading">

                                Loading transactions...

                            </div>

                        )}


                        {/* Error */}

                        {!transactionsLoading &&
                            transactionsError && (

                                <div className="form-error">

                                    {
                                        transactionsError
                                    }

                                </div>

                            )}


                        {/* No transactions */}

                        {!transactionsLoading &&
                            !transactionsError &&
                            transactions.length === 0 && (

                                <div className="dashboard-loading">

                                    No transactions found
                                    for this statement.

                                </div>

                            )}


                        {/* Transaction list */}

                        {!transactionsLoading &&
                            !transactionsError &&
                            transactions.length > 0 && (

                                <div className="statement-transactions-list">

                                    {transactions.map(
                                        (transaction) => {

                                            const isRefund =
                                                transaction.transactionType ===
                                                'REFUND'


                                            const formattedDate =
                                                new Date(
                                                    transaction.transactionDate
                                                ).toLocaleDateString(
                                                    'en-GB',
                                                    {
                                                        day: '2-digit',
                                                        month: 'short',
                                                        year: 'numeric',
                                                    }
                                                )


                                            return (

                                                <div
                                                    key={
                                                        transaction.transactionId
                                                    }
                                                    className="statement-transaction-row"
                                                >


                                                    <div>

                                                        <span className="transaction-date">

                                                            {
                                                                formattedDate
                                                            }

                                                        </span>


                                                        <strong>

                                                            {
                                                                transaction.merchantName
                                                            }

                                                        </strong>


                                                        <span className="transaction-category">

                                                            {
                                                                transaction.category
                                                            }

                                                        </span>

                                                    </div>


                                                    <div>

                                                        <span
                                                            className={
                                                                `transaction-type ${
                                                                    isRefund
                                                                        ? 'refund'
                                                                        : 'purchase'
                                                                }`
                                                            }
                                                        >

                                                            {
                                                                transaction.transactionType
                                                            }

                                                        </span>

                                                    </div>


                                                    <div>

                                                        <strong>

                                                            {isRefund
                                                                ? '-'
                                                                : ''}

                                                            ₹

                                                            {Number(
                                                                transaction.amount
                                                            ).toLocaleString(
                                                                'en-IN',
                                                                {
                                                                    minimumFractionDigits: 2,
                                                                    maximumFractionDigits: 2,
                                                                }
                                                            )}

                                                        </strong>

                                                    </div>


                                                </div>

                                            )

                                        }
                                    )}

                                </div>

                            )}

                    </div>

                </div>

            )}

        </div>

    )

}


export default Statements