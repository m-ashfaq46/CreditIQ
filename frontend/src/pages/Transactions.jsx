import { useEffect, useMemo, useState } from 'react'
import TransactionSummaryCard from '../components/TransactionSummaryCard'
import TransactionTable from '../components/TransactionTable'
import TransactionFilters from '../components/TransactionFilters'
import AddTransactionForm from '../components/AddTransactionForm'
import api from '../api/api'

const USER_ID = 1

function formatTransactionDate(date) {
    const [year, month, day] = date.split('-')

    const transactionDate = new Date(
        Number(year),
        Number(month) - 1,
        Number(day)
    )

    return transactionDate.toLocaleDateString(
        'en-IN',
        {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
        }
    )
}

function formatCategory(category) {
    return category
        .toLowerCase()
        .replace(/_/g, ' ')
        .replace(/\b\w/g, (letter) =>
            letter.toUpperCase()
        )
}

function Transactions() {
    const [transactions, setTransactions] = useState([])
    const [cards, setCards] = useState([])

    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCard, setSelectedCard] =
        useState('ALL')
    const [selectedType, setSelectedType] =
        useState('ALL')
    const [selectedCategory, setSelectedCategory] =
        useState('ALL')

    const [showAddForm, setShowAddForm] =
        useState(false)

    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        async function fetchTransactions() {
            try {
                setLoading(true)
                setError('')

                const cardsResponse =
                    await api.get(
                        `/cards/user/${USER_ID}`
                    )

                const userCards =
                    cardsResponse.data

                setCards(userCards)

                const transactionResponses =
                    await Promise.all(
                        userCards.map((card) =>
                            api.get(
                                `/transactions/card/${card.cardId}`
                            )
                        )
                    )

                const cardNameMap = new Map(
                    userCards.map((card) => [
                        card.cardId,
                        card.cardName,
                    ])
                )

                const allTransactions =
                    transactionResponses
                        .flatMap(
                            (response) =>
                                response.data
                        )
                        .map((transaction) => ({
                            id: transaction.transactionId,
                            cardId: transaction.cardId,
                            cardName:
                                cardNameMap.get(
                                    transaction.cardId
                                ) ||
                                'Unknown Card',
                            date:
                                formatTransactionDate(
                                    transaction.transactionDate
                                ),
                            transactionDate:
                            transaction.transactionDate,
                            createdAt:
                            transaction.createdAt,
                            merchant:
                            transaction.merchantName,
                            category:
                                formatCategory(
                                    transaction.category
                                ),
                            type:
                            transaction.transactionType,
                            amount:
                                Number(
                                    transaction.amount
                                ),
                            rewardQuantity:
                                transaction.rewardQuantity ===
                                null
                                    ? 0
                                    : Number(
                                        transaction.rewardQuantity
                                    ),
                            rewardValue:
                                transaction.rewardMonetaryValue ===
                                null
                                    ? 0
                                    : Number(
                                        transaction.rewardMonetaryValue
                                    ),
                            rewardEligible:
                            transaction.rewardEligible,
                            remarks:
                            transaction.remarks,
                        }))

                setTransactions(
                    allTransactions
                )
            } catch (error) {
                console.error(
                    'Failed to fetch transactions:',
                    error
                )

                setError(
                    'Unable to load transactions. Please make sure the backend is running.'
                )
            } finally {
                setLoading(false)
            }
        }

        fetchTransactions()
    }, [])

    const categories = useMemo(() => {
        return [
            ...new Set(
                transactions.map(
                    (transaction) =>
                        transaction.category
                )
            ),
        ]
    }, [transactions])

    const filteredTransactions = useMemo(() => {
        return transactions.filter(
            (transaction) => {
                const matchesSearch =
                    transaction.merchant
                        .toLowerCase()
                        .includes(
                            searchTerm.toLowerCase()
                        )

                const matchesCard =
                    selectedCard === 'ALL' ||
                    String(
                        transaction.cardId
                    ) ===
                    String(selectedCard)

                const matchesType =
                    selectedType === 'ALL' ||
                    transaction.type ===
                    selectedType

                const matchesCategory =
                    selectedCategory === 'ALL' ||
                    transaction.category ===
                    selectedCategory

                return (
                    matchesSearch &&
                    matchesCard &&
                    matchesType &&
                    matchesCategory
                )
            }
        )
    }, [
        transactions,
        searchTerm,
        selectedCard,
        selectedType,
        selectedCategory,
    ])

    const sortedTransactions = useMemo(() => {
        return [...filteredTransactions].sort(
            (a, b) => {
                const dateDifference =
                    new Date(
                        b.transactionDate
                    ) -
                    new Date(
                        a.transactionDate
                    )

                if (dateDifference !== 0) {
                    return dateDifference
                }

                return (
                    new Date(b.createdAt) -
                    new Date(a.createdAt)
                )
            }
        )
    }, [filteredTransactions])

    const purchaseTransactions =
        transactions.filter(
            (transaction) =>
                transaction.type ===
                'PURCHASE'
        )

    const refundTransactions =
        transactions.filter(
            (transaction) =>
                transaction.type === 'REFUND'
        )

    const totalSpend =
        purchaseTransactions.reduce(
            (total, transaction) =>
                total + transaction.amount,
            0
        )

    const totalRefunds =
        refundTransactions.reduce(
            (total, transaction) =>
                total + transaction.amount,
            0
        )

    function handleTransactionAdded(
        newTransaction
    ) {
        const card = cards.find(
            (item) =>
                item.cardId ===
                newTransaction.cardId
        )

        const formattedTransaction = {
            id: newTransaction.transactionId,
            cardId: newTransaction.cardId,
            cardName:
                card?.cardName ||
                'Unknown Card',
            date:
                formatTransactionDate(
                    newTransaction.transactionDate
                ),
            transactionDate:
            newTransaction.transactionDate,
            createdAt:
            newTransaction.createdAt,
            merchant:
            newTransaction.merchantName,
            category:
                formatCategory(
                    newTransaction.category
                ),
            type:
            newTransaction.transactionType,
            amount:
                Number(
                    newTransaction.amount
                ),
            rewardQuantity:
                newTransaction.rewardQuantity ===
                null
                    ? 0
                    : Number(
                        newTransaction.rewardQuantity
                    ),
            rewardValue:
                newTransaction.rewardMonetaryValue ===
                null
                    ? 0
                    : Number(
                        newTransaction.rewardMonetaryValue
                    ),
            rewardEligible:
            newTransaction.rewardEligible,
            remarks:
            newTransaction.remarks,
        }

        setTransactions((previous) => [
            ...previous,
            formattedTransaction,
        ])

        setShowAddForm(false)
    }

    if (loading) {
        return (
            <div className="transactions-page">
                <div className="page-message">
                    Loading transactions...
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="transactions-page">
                <div className="page-error">
                    {error}
                </div>
            </div>
        )
    }

    return (
        <div className="transactions-page">
            <div className="transactions-heading">
                <div>
                    <h2>Transactions</h2>

                    <p>
                        View and monitor all
                        credit card transactions.
                    </p>
                </div>

                <button
                    className="add-card-button"
                    onClick={() =>
                        setShowAddForm(true)
                    }
                >
                    + Add Transaction
                </button>
            </div>

            {showAddForm && (
                <AddTransactionForm
                    onCancel={() =>
                        setShowAddForm(false)
                    }
                    onTransactionAdded={
                        handleTransactionAdded
                    }
                    cards={cards}
                />
            )}

            <div className="transaction-summary-grid">
                <TransactionSummaryCard
                    title="Total Transactions"
                    value={
                        transactions.length
                    }
                    description="Recorded transactions"
                />

                <TransactionSummaryCard
                    title="Purchases"
                    value={
                        purchaseTransactions.length
                    }
                    description="Purchase transactions"
                />

                <TransactionSummaryCard
                    title="Refunds"
                    value={`₹${totalRefunds.toLocaleString(
                        'en-IN'
                    )}`}
                    description="Total refunded amount"
                />

                <TransactionSummaryCard
                    title="Total Spend"
                    value={`₹${totalSpend.toLocaleString(
                        'en-IN'
                    )}`}
                    description="Total purchase amount"
                />
            </div>

            <TransactionFilters
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                selectedCard={selectedCard}
                setSelectedCard={
                    setSelectedCard
                }
                selectedType={selectedType}
                setSelectedType={
                    setSelectedType
                }
                selectedCategory={
                    selectedCategory
                }
                setSelectedCategory={
                    setSelectedCategory
                }
                cards={cards}
                categories={categories}
            />

            <TransactionTable
                transactions={
                    sortedTransactions
                }
            />
        </div>
    )
}

export default Transactions