import { useEffect, useState } from 'react'
import api from '../api/api'

function Rewards() {

    const [cards, setCards] = useState([])
    const [rewardTransactions, setRewardTransactions] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    // Temporary user ID.
    // Later this will come from authentication.
    const userId = 1


    // ==========================
    // Icons
    // ==========================

    function GiftIcon() {
        return (
            <svg
                viewBox="0 0 24 24"
                className="reward-icon-svg"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
            >
                <rect x="3" y="8" width="18" height="13" rx="2" />
                <path d="M12 8v13" />
                <path d="M3 12h18" />
                <path d="M12 8H8.5a2.5 2.5 0 1 1 0-5C10.5 3 12 8 12 8Z" />
                <path d="M12 8h3.5a2.5 2.5 0 1 0 0-5C13.5 3 12 8 12 8Z" />
            </svg>
        )
    }


    function CardIcon() {
        return (
            <svg
                viewBox="0 0 24 24"
                className="reward-icon-svg"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
            >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 9h18" />
                <path d="M7 14h4" />
            </svg>
        )
    }


    function ChartIcon() {
        return (
            <svg
                viewBox="0 0 24 24"
                className="reward-icon-svg"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
            >
                <path d="M4 19V5" />
                <path d="M4 19h16" />
                <path d="m7 15 4-4 3 2 5-6" />
                <path d="M17 7h2v2" />
            </svg>
        )
    }


    function WalletIcon() {
        return (
            <svg
                viewBox="0 0 24 24"
                className="reward-icon-svg"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
            >
                <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H19v4H6.5A2.5 2.5 0 0 0 4 10.5v7A2.5 2.5 0 0 0 6.5 20H19V8" />
                <path d="M19 12h2v5h-2a2.5 2.5 0 0 1 0-5Z" />
            </svg>
        )
    }


    function StarIcon() {
        return (
            <svg
                viewBox="0 0 24 24"
                className="reward-icon-svg"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
            >
                <circle cx="12" cy="12" r="9" />
                <path d="m12 7 1.5 3 3.5.5-2.5 2.5.6 3.5-3.1-1.7-3.1 1.7.6-3.5L7 10.5l3.5-.5L12 7Z" />
            </svg>
        )
    }


    function CoinIcon() {
        return (
            <svg
                viewBox="0 0 24 24"
                className="reward-icon-svg"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
            >
                <ellipse cx="12" cy="6" rx="7" ry="3" />
                <path d="M5 6v5c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
                <path d="M5 11v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5" />
            </svg>
        )
    }


    // ==========================
    // Fetch Reward Data
    // ==========================

    async function fetchRewards() {

        try {

            setLoading(true)
            setError('')


            const cardsResponse =
                await api.get(
                    `/cards/user/${userId}`
                )


            const cardData =
                cardsResponse.data


            setCards(cardData)


            /*
             * Fetch transactions for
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


            const allTransactions =
                transactionResponses.flatMap(
                    (response) =>
                        response.data
                )


            /*
             * Only reward-earning
             * transactions.
             */
            const eligibleTransactions =
                allTransactions.filter(
                    (transaction) =>
                        transaction.rewardEligible === true
                )


            /*
             * Card lookup.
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
             * Add card information.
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

                            rewardMode:
                                transaction.rewardMode ||
                                card?.rewardMode ||
                                'REWARD_POINTS',
                        }
                    }
                )


            /*
             * Newest first.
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


    useEffect(() => {

        fetchRewards()

    }, [])


    // ==========================
    // Helpers
    // ==========================

    function formatNumber(value) {

        return Number(
            value || 0
        ).toLocaleString(
            'en-IN',
            {
                maximumFractionDigits: 2,
            }
        )
    }


    function formatCurrency(value) {

        return `₹${Number(
            value || 0
        ).toLocaleString(
            'en-IN',
            {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
            }
        )}`
    }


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


    function getRewardMode(card) {

        return (
            card.rewardMode ||
            'REWARD_POINTS'
        )
    }


    function getRewardModeLabel(mode) {

        const labels = {
            CASHBACK: 'Cashback',
            REWARD_POINTS: 'Reward Points',
            NOVIO_COINS: 'Novio Coins',
        }

        return (
            labels[mode] ||
            'Rewards'
        )
    }


    // ==========================
    // Portfolio Totals
    // ==========================

    const totalRewardValue =
        cards.reduce(
            (total, card) =>
                total +
                Number(
                    card.rewardValueBalance || 0
                ),
            0
        )


    const rewardBearingCards =
        cards.filter(
            (card) =>
                Number(
                    card.rewardQuantityBalance || 0
                ) > 0
        ).length


    const rewardEarningTransactions =
        rewardTransactions.length


    /*
     * Separate balances by reward mode.
     */
    const rewardModeTotals = {
        CASHBACK: {
            quantity: 0,
            value: 0,
        },

        REWARD_POINTS: {
            quantity: 0,
            value: 0,
        },

        NOVIO_COINS: {
            quantity: 0,
            value: 0,
        },
    }


    cards.forEach((card) => {

        const mode =
            getRewardMode(card)


        if (!rewardModeTotals[mode]) {
            return
        }


        rewardModeTotals[mode].quantity +=
            Number(
                card.rewardQuantityBalance || 0
            )


        rewardModeTotals[mode].value +=
            Number(
                card.rewardValueBalance || 0
            )

    })


    // ==========================
    // Render
    // ==========================

    return (

        <div className="rewards-page">

            <div className="rewards-breadcrumb">
                Portfolio Rewards
            </div>


            <div className="rewards-heading">

                <h2>
                    Rewards
                </h2>

                <p>
                    Track your reward balances,
                    earning activity and current
                    monetary value.
                </p>

            </div>


            {loading && (

                <div className="rewards-loading">
                    Loading rewards...
                </div>

            )}


            {error && (

                <div className="form-error">
                    {error}
                </div>

            )}


            {!loading && !error && (

                <>

                    {/* ==========================
                        Main Reward Summary
                    ========================== */}

                    <div className="rewards-main-summary">

                        <div className="rewards-summary-top">

                            <div className="rewards-summary-icon rewards-summary-icon-purple">
                                <GiftIcon />
                            </div>


                            <div>

                                <span className="rewards-summary-label">
                                    TOTAL REWARD VALUE
                                </span>

                                <strong className="rewards-summary-value">
                                    {formatCurrency(
                                        totalRewardValue
                                    )}
                                </strong>

                                <p>
                                    Current monetary value
                                    of all accumulated rewards
                                </p>

                            </div>

                        </div>


                        <div className="rewards-summary-metrics">

                            <div className="reward-metric">

                                <div className="reward-metric-icon reward-metric-purple">
                                    <CardIcon />
                                </div>

                                <div>

                                    <strong>
                                        {rewardBearingCards}
                                    </strong>

                                    <span>
                                        Reward-bearing cards
                                    </span>

                                </div>

                            </div>


                            <div className="reward-metric-divider" />


                            <div className="reward-metric">

                                <div className="reward-metric-icon reward-metric-green">
                                    <ChartIcon />
                                </div>

                                <div>

                                    <strong>
                                        {rewardEarningTransactions}
                                    </strong>

                                    <span>
                                        Reward-earning transactions
                                    </span>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* ==========================
                        Reward Modes
                    ========================== */}

                    <div className="reward-mode-grid">

                        <div className="reward-mode-card cashback-card">

                            <div className="reward-mode-icon">
                                <WalletIcon />
                            </div>

                            <div className="reward-mode-content">

                                <span>
                                    Cashback
                                </span>

                                <strong>
                                    {formatNumber(
                                        rewardModeTotals
                                            .CASHBACK
                                            .quantity
                                    )}
                                </strong>

                                <small>
                                    {formatCurrency(
                                        rewardModeTotals
                                            .CASHBACK
                                            .value
                                    )} value
                                </small>

                            </div>

                        </div>


                        <div className="reward-mode-card points-card">

                            <div className="reward-mode-icon">
                                <StarIcon />
                            </div>

                            <div className="reward-mode-content">

                                <span>
                                    Reward Points
                                </span>

                                <strong>
                                    {formatNumber(
                                        rewardModeTotals
                                            .REWARD_POINTS
                                            .quantity
                                    )}
                                </strong>

                                <small>
                                    {formatCurrency(
                                        rewardModeTotals
                                            .REWARD_POINTS
                                            .value
                                    )} value
                                </small>

                            </div>

                        </div>


                        <div className="reward-mode-card coins-card">

                            <div className="reward-mode-icon">
                                <CoinIcon />
                            </div>

                            <div className="reward-mode-content">

                                <span>
                                    Novio Coins
                                </span>

                                <strong>
                                    {formatNumber(
                                        rewardModeTotals
                                            .NOVIO_COINS
                                            .quantity
                                    )}
                                </strong>

                                <small>
                                    {formatCurrency(
                                        rewardModeTotals
                                            .NOVIO_COINS
                                            .value
                                    )} value
                                </small>

                            </div>

                        </div>

                    </div>


                    {/* ==========================
                        Rewards By Card
                    ========================== */}

                    <div className="rewards-section">

                        <div className="rewards-section-heading">

                            <h3>
                                Rewards by Card
                            </h3>

                            <p>
                                Current reward balance
                                and monetary value for each card.
                            </p>

                        </div>


                        <div className="card-rewards-grid">

                            {cards.map((card) => {

                                const mode =
                                    getRewardMode(card)


                                return (

                                    <div
                                        className="card-reward-item"
                                        key={card.cardId}
                                    >

                                        <div className="card-reward-header">

                                            <div>

                                                <span className="card-reward-bank">
                                                    {card.bankName}
                                                </span>

                                                <h4>
                                                    {card.cardName}
                                                </h4>

                                                <span
                                                    className={`reward-mode-badge ${mode.toLowerCase()}`}
                                                >
                                                    {getRewardModeLabel(
                                                        mode
                                                    )}
                                                </span>

                                            </div>


                                            <div className="card-reward-icon">
                                                <CardIcon />
                                            </div>

                                        </div>


                                        <div className="card-reward-values">

                                            <div>

                                                <span>
                                                    Reward Balance
                                                </span>

                                                <strong>
                                                    {formatNumber(
                                                        card.rewardQuantityBalance
                                                    )}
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

                            })}

                        </div>

                    </div>


                    {/* ==========================
    Reward History
========================== */}

                    <div className="rewards-history">

                        <div className="rewards-history-header">

                            <div className="rewards-history-title">

                                <div className="rewards-history-icon">
                                    <ChartIcon />
                                </div>

                                <div>
                                    <h3>
                                        Reward Earning History
                                    </h3>

                                    <p>
                                        Transactions that earned rewards.
                                    </p>
                                </div>

                            </div>

                            <div className="rewards-history-count">
                                {rewardTransactions.length} transactions
                            </div>

                        </div>


                        {rewardTransactions.length === 0 ? (

                            <div className="rewards-empty">

                                <h3>
                                    No reward transactions
                                </h3>

                                <p>
                                    Reward-eligible transactions
                                    will appear here.
                                </p>

                            </div>

                        ) : (

                            <div className="rewards-table-card">

                                <div className="rewards-table-wrapper">

                                    <table className="rewards-table">

                                        <thead>

                                        <tr>

                                            <th>
                                                Date
                                            </th>

                                            <th>
                                                Card
                                            </th>

                                            <th>
                                                Merchant
                                            </th>

                                            <th className="rewards-table-amount">
                                                Amount
                                            </th>

                                            <th>
                                                Category
                                            </th>

                                            <th className="rewards-table-reward">
                                                Reward
                                            </th>

                                            <th className="rewards-table-value">
                                                Value
                                            </th>

                                        </tr>

                                        </thead>


                                        <tbody>

                                        {rewardTransactions.map(
                                            (transaction) => {

                                                const mode =
                                                    transaction.rewardMode ||
                                                    'REWARD_POINTS'

                                                const modeLabel =
                                                    getRewardModeLabel(mode)

                                                return (

                                                    <tr
                                                        key={
                                                            transaction.transactionId
                                                        }
                                                    >

                                                        {/* DATE */}

                                                        <td>

                                        <span className="reward-history-date">
                                            {formatDate(
                                                transaction.transactionDate
                                            )}
                                        </span>

                                                        </td>


                                                        {/* CARD */}

                                                        <td>

                                                            <div className="reward-history-card">

                                                                <div className="reward-history-card-icon">
                                                                    <CardIcon />
                                                                </div>

                                                                <strong>
                                                                    {
                                                                        transaction.cardName
                                                                    }
                                                                </strong>

                                                            </div>

                                                        </td>


                                                        {/* MERCHANT */}

                                                        <td>

                                        <span className="reward-history-merchant">
                                            {
                                                transaction.merchantName
                                            }
                                        </span>

                                                        </td>


                                                        {/* AMOUNT */}

                                                        <td className="rewards-table-amount">

                                                            <strong className="reward-history-amount">
                                                                {formatCurrency(
                                                                    transaction.amount
                                                                )}
                                                            </strong>

                                                        </td>


                                                        {/* CATEGORY */}

                                                        <td>

                                        <span className="reward-category">
                                            {
                                                transaction.category
                                            }
                                        </span>

                                                        </td>


                                                        {/* REWARD */}

                                                        <td className="rewards-table-reward">

                                                            <div
                                                                className={`reward-history-reward ${mode.toLowerCase()}`}
                                                            >

                                            <span className="reward-history-reward-badge">
                                                {modeLabel}
                                            </span>

                                                                <strong>
                                                                    {
                                                                        formatNumber(
                                                                            transaction.rewardQuantity
                                                                        )
                                                                    }
                                                                </strong>

                                                            </div>

                                                        </td>


                                                        {/* VALUE */}

                                                        <td className="rewards-table-value">

                                                            <strong
                                                                className={`reward-history-value ${mode.toLowerCase()}`}
                                                            >
                                                                {formatCurrency(
                                                                    transaction.rewardMonetaryValue
                                                                )}
                                                            </strong>

                                                        </td>

                                                    </tr>

                                                )

                                            }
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