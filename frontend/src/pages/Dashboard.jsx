import { useEffect, useState } from 'react'
import api from '../api/api'

import SummaryCard from '../components/SummaryCard'
import CreditUtilizationCard from '../components/CreditUtilizationCard'
import RewardSummaryCard from '../components/RewardSummaryCard'
import TransactionTable from '../components/TransactionTable'


function Dashboard() {

    const [summary, setSummary] = useState(null)

    const [transactions, setTransactions] = useState([])

    const [loading, setLoading] = useState(true)

    const [error, setError] = useState('')


    useEffect(() => {

        loadDashboard()

    }, [])


    async function loadDashboard() {

        try {

            setLoading(true)

            setError('')


            const summaryResponse =
                await api.get(
                    '/dashboard/summary'
                )


            setSummary(
                summaryResponse.data
            )


            /*
             * Load all cards so that we can
             * retrieve their recent transactions.
             */
            const cardsResponse =
                await api.get(
                    '/cards/user/1'
                )


            const cards =
                cardsResponse.data || []


            /*
             * Fetch transactions for every card.
             */
            const transactionResponses =
                await Promise.all(
                    cards.map(async (card) => {

                        try {

                            const response =
                                await api.get(
                                    `/transactions/card/${card.cardId}`
                                )

                            return response.data || []

                        } catch (error) {

                            console.error(
                                `Failed to load transactions for card ${card.cardId}:`,
                                error
                            )

                            return []
                        }

                    })
                )


            /*
             * Flatten all transactions into
             * a single array.
             */
            const allTransactions =
                transactionResponses.flat()


            /*
             * Sort newest transactions first.
             */
            allTransactions.sort(
                (a, b) =>
                    new Date(b.transactionDate) -
                    new Date(a.transactionDate)
            )


            /*
             * Show only the five most recent
             * transactions on the Dashboard.
             */
            setTransactions(
                allTransactions.slice(0, 5)
            )


        } catch (error) {

            console.error(
                'Failed to load dashboard:',
                error
            )

            setError(
                error.response?.data?.message ||
                'Unable to load dashboard data.'
            )

        } finally {

            setLoading(false)

        }
    }


    if (loading) {

        return (
            <div className="page-container">

                <div className="dashboard-card">

                    <p>
                        Loading dashboard...
                    </p>

                </div>

            </div>
        )
    }


    if (error) {

        return (
            <div className="page-container">

                <div className="dashboard-card">

                    <p className="form-error">
                        {error}
                    </p>

                </div>

            </div>
        )
    }


    if (!summary) {

        return (
            <div className="page-container">

                <div className="dashboard-card">

                    <p>
                        No dashboard data available.
                    </p>

                </div>

            </div>
        )
    }


    return (

        <div className="page-container">

            {/* =========================================
                Page Header
            ========================================= */}

            <div className="page-header">

                <div>

                    <h2>
                        Dashboard
                    </h2>

                    <p>
                        Overview of your credit card portfolio.
                    </p>

                </div>

            </div>


            {/* =========================================
                Portfolio Summary
            ========================================= */}

            <div className="dashboard-grid">

                <SummaryCard
                    title="Total Credit Cards"
                    value={
                        summary.totalCards
                    }
                />

                <SummaryCard
                    title="Total Credit Limit"
                    value={
                        `₹${Number(
                            summary.totalCreditLimit || 0
                        ).toLocaleString(
                            'en-IN',
                            {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                            }
                        )}`
                    }
                />

                <SummaryCard
                    title="Available Credit"
                    value={
                        `₹${Number(
                            summary.availableCreditLimit || 0
                        ).toLocaleString(
                            'en-IN',
                            {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                            }
                        )}`
                    }
                />

                <SummaryCard
                    title="Current Spend"
                    value={
                        `₹${Number(
                            summary.totalCurrentSpend || 0
                        ).toLocaleString(
                            'en-IN',
                            {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                            }
                        )}`
                    }
                />

                <SummaryCard
                    title="Total Outstanding"
                    value={
                        `₹${Number(
                            summary.totalOutstanding || 0
                        ).toLocaleString(
                            'en-IN',
                            {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                            }
                        )}`
                    }
                />

                <SummaryCard
                    title="Total Unbilled"
                    value={
                        `₹${Number(
                            summary.totalUnbilled || 0
                        ).toLocaleString(
                            'en-IN',
                            {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                            }
                        )}`
                    }
                />

                <SummaryCard
                    title="Active Statements"
                    value={
                        summary.activeStatements
                    }
                />

            </div>


            {/* =========================================
                Utilization + Rewards
            ========================================= */}

            <div className="dashboard-two-column">

                <CreditUtilizationCard
                    totalLimit={
                        summary.totalCreditLimit
                    }
                    availableLimit={
                        summary.availableCreditLimit
                    }
                />

                <RewardSummaryCard
                    rewardBalances={
                        summary.rewardBalances
                    }
                    rewardValue={
                        summary.totalRewardValue
                    }
                />

            </div>


            {/* =========================================
                Recent Transactions
            ========================================= */}

            <div className="dashboard-card">

                <div className="dashboard-card-header">

                    <div>

                        <p className="dashboard-card-label">
                            Activity
                        </p>

                        <h3>
                            Recent Transactions
                        </h3>

                    </div>

                </div>


                <TransactionTable
                    transactions={
                        transactions
                    }
                />

            </div>

        </div>
    )
}


export default Dashboard