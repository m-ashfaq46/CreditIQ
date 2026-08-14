import { useEffect, useState } from 'react'
import api from '../api/api'

import SummaryCard from '../components/SummaryCard'
import CreditUtilizationCard from '../components/CreditUtilizationCard'
import RewardSummaryCard from '../components/RewardSummaryCard'
import TransactionTable from '../components/TransactionTable'

function Dashboard() {

    const [summary, setSummary] =
        useState(null)

    const [recentTransactions, setRecentTransactions] =
        useState([])

    const [loading, setLoading] =
        useState(true)

    const [error, setError] =
        useState('')

    /*
     * Temporary user ID.
     *
     * Later this will come from
     * the logged-in user.
     */
    const userId = 1


    // ==========================
    // Fetch Dashboard Data
    // ==========================

    useEffect(() => {

        async function fetchDashboardData() {

            try {

                setLoading(true)
                setError('')


                // ==========================
                // 1. Dashboard Summary
                // ==========================

                const summaryResponse =
                    await api.get(
                        '/dashboard/summary'
                    )

                setSummary(
                    summaryResponse.data
                )


                // ==========================
                // 2. User's Credit Cards
                // ==========================

                const cardsResponse =
                    await api.get(
                        `/cards/user/${userId}`
                    )

                const cards =
                    cardsResponse.data


                // ==========================
                // 3. Transactions
                // ==========================

                const transactionResponses =
                    await Promise.all(
                        cards.map((card) =>
                            api.get(
                                `/transactions/card/${card.cardId}`
                            )
                        )
                    )


                // ==========================
                // 4. Combine Transactions
                // ==========================

                const allTransactions =
                    transactionResponses.flatMap(
                        (response) =>
                            response.data
                    )


                // ==========================
                // 5. Sort Newest First
                // ==========================

                allTransactions.sort(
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


                // ==========================
                // 6. Latest 5 Transactions
                // ==========================

                const latestTransactions =
                    allTransactions
                        .slice(0, 5)
                        .map(
                            (transaction) => ({

                                id:
                                transaction.transactionId,

                                date:
                                    new Date(
                                        transaction.transactionDate
                                    ).toLocaleDateString(
                                        'en-GB',
                                        {
                                            day: '2-digit',
                                            month: 'short',
                                            year: 'numeric',
                                        }
                                    ),

                                merchant:
                                transaction.merchantName,

                                category:
                                transaction.category,

                                type:
                                transaction.transactionType,

                                amount:
                                transaction.amount,

                            })
                        )


                setRecentTransactions(
                    latestTransactions
                )

            } catch (error) {

                console.error(
                    'Failed to load dashboard:',
                    error
                )

                setError(
                    error.response?.data?.message ||
                    'Unable to load dashboard data. Please make sure the backend is running.'
                )

            } finally {

                setLoading(false)

            }
        }

        fetchDashboardData()

    }, [])


    // ==========================
    // Currency Formatter
    // ==========================

    function formatCurrency(amount) {

        return `₹${Number(
            amount || 0
        ).toLocaleString(
            'en-IN',
            {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
            }
        )}`
    }


    return (

        <div className="dashboard">


            {/* ==========================
                Heading
            ========================== */}

            <div className="dashboard-heading">

                <h2>
                    Overview
                </h2>

                <p>
                    Here's a summary of your credit card portfolio.
                </p>

            </div>


            {/* ==========================
                Loading
            ========================== */}

            {loading && (

                <div className="dashboard-loading">

                    Loading dashboard...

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
                Summary Cards
            ========================== */}

            {summary && (

                <>

                    <div className="summary-grid">


                        <SummaryCard
                            title="Total Credit Cards"
                            value={
                                summary.totalCards
                            }
                            description="Cards in your portfolio"
                        />


                        <SummaryCard
                            title="Total Credit Limit"
                            value={formatCurrency(
                                summary.totalCreditLimit
                            )}
                            description="Combined credit limit"
                        />


                        <SummaryCard
                            title="Available Credit"
                            value={formatCurrency(
                                summary.availableCreditLimit
                            )}
                            description="Currently available"
                        />


                        <SummaryCard
                            title="Current Spend"
                            value={formatCurrency(
                                summary.totalCurrentSpend
                            )}
                            description="Current portfolio spend"
                        />


                        <SummaryCard
                            title="Total Outstanding"
                            value={formatCurrency(
                                summary.totalOutstanding
                            )}
                            description="Amount currently owed"
                        />


                        <SummaryCard
                            title="Total Unbilled"
                            value={formatCurrency(
                                summary.totalUnbilled
                            )}
                            description="Transactions not yet billed"
                        />


                        <SummaryCard
                            title="Active Statements"
                            value={
                                summary.activeStatements
                            }
                            description="Currently open statements"
                        />


                    </div>


                    {/* ==========================
                        Utilization + Rewards
                    ========================== */}

                    <div className="dashboard-grid">


                        <CreditUtilizationCard

                            totalLimit={
                                summary.totalCreditLimit
                            }

                            availableLimit={
                                summary.availableCreditLimit
                            }

                        />


                        <RewardSummaryCard

                            rewardQuantity={
                                summary.totalRewardQuantity
                            }

                            rewardValue={
                                summary.totalRewardValue
                            }

                        />


                    </div>

                </>

            )}


            {/* ==========================
                Recent Transactions
            ========================== */}

            <TransactionTable
                transactions={
                    recentTransactions
                }
            />


        </div>

    )
}

export default Dashboard