import { useEffect, useState } from 'react'
import api from '../api/api'

function Rewards() {

    const [cards, setCards] = useState([])

    const [rewardTransactions, setRewardTransactions] =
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
    // Fetch Reward Data
    // ==========================

    async function fetchRewards() {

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


            const cardData =
                cardsResponse.data

            setCards(cardData)


            /*
             * Get transactions for
             * every card.
             */
            const transactionResponses =
                await Promise.all(
                    cardData.map((card) =>
                        api.get(
                            `/transactions/card/${card.cardId}`
                        )
                    )
                )


            /*
             * Combine transactions from
             * all cards.
             */
            const allTransactions =
                transactionResponses.flatMap(
                    (response) =>
                        response.data
                )


            /*
             * Keep only transactions that
             * actually earned rewards.
             */
            const eligibleTransactions =
                allTransactions.filter(
                    (transaction) =>
                        transaction.rewardEligible ===
                        true
                )


            /*
             * Create a card lookup so that
             * we can display the card name
             * beside each reward transaction.
             */
            const cardMap =
                new Map()

            cardData.forEach((card) => {

                cardMap.set(
                    card.cardId,
                    card
                )

            })


            /*
             * Add card information to
             * each reward transaction.
             */
            const formattedTransactions =
                eligibleTransactions.map(
                    (transaction) => {

                        const card =
                            cardMap.get(
                                transaction.cardId
                            )


                        return {

                            ...transaction,

                            cardName:
                                card
                                    ? card.cardName
                                    : 'Unknown Card',

                        }

                    }
                )


            /*
             * Sort:
             *
             * newest transaction date first.
             *
             * Same transaction date:
             * newest createdAt first.
             */
            formattedTransactions.sort(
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


            setRewardTransactions(
                formattedTransactions
            )

        } catch (error) {

            console.error(
                'Failed to fetch rewards:',
                error
            )


            setError(
                'Unable to load reward information. Please make sure the backend is running.'
            )

        } finally {

            setLoading(false)

        }
    }


    // ==========================
    // Initial Load
    // ==========================

    useEffect(() => {

        fetchRewards()

    }, [])


    // ==========================
    // Calculate Totals
    // ==========================

    const totalRewardQuantity =
        cards.reduce(
            (total, card) =>
                total +
                Number(
                    card.rewardQuantityBalance ||
                    0
                ),
            0
        )


    const totalRewardValue =
        cards.reduce(
            (total, card) =>
                total +
                Number(
                    card.rewardValueBalance ||
                    0
                ),
            0
        )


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
    // Render
    // ==========================

    return (

        <div className="rewards-page">


            {/* ==========================
                Heading
            ========================== */}

            <div className="rewards-heading">

                <h2>
                    Rewards
                </h2>

                <p>
                    Track your credit card rewards
                    and accumulated value.
                </p>

            </div>


            {/* ==========================
                Loading
            ========================== */}

            {loading && (

                <div className="dashboard-loading">

                    Loading rewards...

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


            {!loading &&
                !error && (

                    <>

                        {/* ==========================
                            Reward Summary
                        ========================== */}

                        <div className="rewards-summary">


                            <div className="summary-card">

                                <span>
                                    Total Reward Units
                                </span>

                                <strong>

                                    {
                                        totalRewardQuantity
                                    }

                                </strong>

                                <p>
                                    Accumulated across
                                    your cards
                                </p>

                            </div>


                            <div className="summary-card">

                                <span>
                                    Total Reward Value
                                </span>

                                <strong>

                                    {formatCurrency(
                                        totalRewardValue
                                    )}

                                </strong>

                                <p>
                                    Current monetary
                                    value of rewards
                                </p>

                            </div>


                            <div className="summary-card">

                                <span>
                                    Reward-bearing Cards
                                </span>

                                <strong>

                                    {cards.length}

                                </strong>

                                <p>
                                    Cards in your portfolio
                                </p>

                            </div>

                        </div>


                        {/* ==========================
                            Card-wise Rewards
                        ========================== */}

                        <div className="rewards-section">


                            <div className="rewards-section-header">

                                <div>

                                    <h3>
                                        Rewards by Card
                                    </h3>

                                    <p>
                                        Current reward balance
                                        for each card.
                                    </p>

                                </div>

                            </div>


                            <div className="rewards-card-grid">

                                {cards.map(
                                    (card) => (

                                        <div
                                            key={
                                                card.cardId
                                            }
                                            className="reward-card"
                                        >


                                            <div>

                                                <span>

                                                    {
                                                        card.bankName
                                                    }

                                                </span>

                                                <h4>

                                                    {
                                                        card.cardName
                                                    }

                                                </h4>

                                            </div>


                                            <div className="reward-card-values">


                                                <div>

                                                    <span>
                                                        Reward Units
                                                    </span>

                                                    <strong>

                                                        {
                                                            card.rewardQuantityBalance
                                                        }

                                                    </strong>

                                                </div>


                                                <div>

                                                    <span>
                                                        Monetary Value
                                                    </span>

                                                    <strong>

                                                        {formatCurrency(
                                                            card.rewardValueBalance
                                                        )}

                                                    </strong>

                                                </div>


                                            </div>

                                        </div>

                                    )
                                )}

                            </div>

                        </div>


                        {/* ==========================
                            Reward History
                        ========================== */}

                        <div className="rewards-history">


                            <div className="rewards-section-header">

                                <div>

                                    <h3>
                                        Reward Earning History
                                    </h3>

                                    <p>
                                        Transactions that
                                        earned rewards.
                                    </p>

                                </div>

                            </div>


                            {rewardTransactions.length ===
                            0 ? (

                                <div className="rewards-empty">

                                    <h3>
                                        No reward transactions
                                    </h3>

                                    <p>
                                        Reward-eligible
                                        transactions will
                                        appear here.
                                    </p>

                                </div>

                            ) : (

                                <div className="rewards-table-card">

                                    <div className="rewards-table-wrapper">

                                        <table className="rewards-table">

                                            <thead>

                                            <tr>

                                                <th>
                                                    DATE
                                                </th>

                                                <th>
                                                    CARD
                                                </th>

                                                <th>
                                                    MERCHANT
                                                </th>

                                                <th>
                                                    AMOUNT
                                                </th>

                                                <th>
                                                    CATEGORY
                                                </th>

                                                <th>
                                                    REWARD UNITS
                                                </th>

                                                <th>
                                                    VALUE
                                                </th>

                                            </tr>

                                            </thead>


                                            <tbody>

                                            {rewardTransactions.map(
                                                (
                                                    transaction
                                                ) => (

                                                    <tr
                                                        key={
                                                            transaction.transactionId
                                                        }
                                                    >

                                                        <td>

                                                            {
                                                                formatDate(
                                                                    transaction.transactionDate
                                                                )
                                                            }

                                                        </td>


                                                        <td>

                                                            <strong>

                                                                {
                                                                    transaction.cardName
                                                                }

                                                            </strong>

                                                        </td>


                                                        <td>

                                                            {
                                                                transaction.merchantName
                                                            }

                                                        </td>


                                                        <td>

                                                            <strong>

                                                                {formatCurrency(
                                                                    transaction.amount
                                                                )}

                                                            </strong>

                                                        </td>


                                                        <td>

                                                            {
                                                                transaction.category
                                                            }

                                                        </td>


                                                        <td>

                                                            <strong>

                                                                {
                                                                    transaction.rewardQuantity
                                                                }

                                                            </strong>

                                                        </td>


                                                        <td>

                                                            <strong>

                                                                {formatCurrency(
                                                                    transaction.rewardMonetaryValue
                                                                )}

                                                            </strong>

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

                    </>

                )}

        </div>

    )
}

export default Rewards