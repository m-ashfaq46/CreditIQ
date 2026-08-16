import { useEffect, useMemo, useState } from 'react'
import TransactionSummaryCard from '../components/TransactionSummaryCard'
import TransactionTable from '../components/TransactionTable'
import TransactionFilters from '../components/TransactionFilters'
import AddTransactionForm from '../components/AddTransactionForm'
import api from '../api/api'


const USER_ID = 1

const TRANSACTIONS_PER_PAGE = 10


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

    const [transactions, setTransactions] =
        useState([])

    const [cards, setCards] =
        useState([])


    const [searchTerm, setSearchTerm] =
        useState('')

    const [selectedCard, setSelectedCard] =
        useState('ALL')

    const [selectedType, setSelectedType] =
        useState('ALL')

    const [selectedCategory, setSelectedCategory] =
        useState('ALL')


    const [showAddForm, setShowAddForm] =
        useState(false)


    const [currentPage, setCurrentPage] =
        useState(1)


    const [loading, setLoading] =
        useState(true)

    const [error, setError] =
        useState('')


    /*
     * =========================================
     * Fetch Transactions
     * =========================================
     */

    useEffect(() => {

        async function fetchTransactions() {

            try {

                setLoading(true)

                setError('')


                /*
                 * Load all cards belonging to the user.
                 */

                const cardsResponse =
                    await api.get(
                        `/cards/user/${USER_ID}`
                    )


                const userCards =
                    cardsResponse.data


                setCards(userCards)


                /*
                 * Fetch transactions for every card.
                 */

                const transactionResponses =
                    await Promise.all(
                        userCards.map((card) =>
                            api.get(
                                `/transactions/card/${card.cardId}`
                            )
                        )
                    )


                /*
                 * Create a map so that we can
                 * display the card name.
                 */

                const cardNameMap =
                    new Map(
                        userCards.map((card) => [
                            card.cardId,
                            card.cardName,
                        ])
                    )


                /*
                 * Flatten all transactions into
                 * one array.
                 */

                const allTransactions =
                    transactionResponses
                        .flatMap(
                            (response) =>
                                response.data
                        )
                        .map((transaction) => ({

                            id:
                            transaction.transactionId,

                            cardId:
                            transaction.cardId,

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


    /*
     * =========================================
     * Categories
     * =========================================
     */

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


    /*
     * =========================================
     * Filtering
     * =========================================
     */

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


    /*
     * =========================================
     * Sorting
     * =========================================
     */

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


    /*
     * =========================================
     * Reset pagination when filters change
     * =========================================
     */

    useEffect(() => {

        setCurrentPage(1)

    }, [
        searchTerm,
        selectedCard,
        selectedType,
        selectedCategory,
    ])


    /*
     * =========================================
     * Transaction Summary
     *
     * IMPORTANT:
     * These calculations use ALL transactions,
     * not only the current page.
     * =========================================
     */

    const purchaseTransactions =
        transactions.filter(
            (transaction) =>
                transaction.type ===
                'PURCHASE'
        )


    const refundTransactions =
        transactions.filter(
            (transaction) =>
                transaction.type ===
                'REFUND'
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


    /*
     * =========================================
     * Pagination
     * =========================================
     */

    const totalPages =
        Math.ceil(
            sortedTransactions.length /
            TRANSACTIONS_PER_PAGE
        )


    /*
     * Make sure the current page is still valid
     * after filtering.
     */

    useEffect(() => {

        if (
            totalPages > 0 &&
            currentPage > totalPages
        ) {

            setCurrentPage(totalPages)

        }

    }, [
        totalPages,
        currentPage,
    ])


    const paginatedTransactions =
        useMemo(() => {

            const startIndex =
                (currentPage - 1) *
                TRANSACTIONS_PER_PAGE


            const endIndex =
                startIndex +
                TRANSACTIONS_PER_PAGE


            return sortedTransactions.slice(
                startIndex,
                endIndex
            )

        }, [
            sortedTransactions,
            currentPage,
        ])


    /*
     * =========================================
     * Pagination Information
     * =========================================
     */

    const startTransaction =
        sortedTransactions.length === 0
            ? 0
            : (
            (currentPage - 1) *
            TRANSACTIONS_PER_PAGE
        ) + 1


    const endTransaction =
        Math.min(
            currentPage *
            TRANSACTIONS_PER_PAGE,
            sortedTransactions.length
        )


    /*
     * =========================================
     * Pagination Page Numbers
     * =========================================
     */

    const pageNumbers = useMemo(() => {

        const pages = []

        if (totalPages <= 7) {

            for (
                let page = 1;
                page <= totalPages;
                page++
            ) {

                pages.push(page)

            }

            return pages

        }


        /*
         * Always show first page.
         */

        pages.push(1)


        /*
         * Pages around current page.
         */

        let startPage =
            Math.max(
                2,
                currentPage - 1
            )

        let endPage =
            Math.min(
                totalPages - 1,
                currentPage + 1
            )


        /*
         * Show left ellipsis.
         */

        if (startPage > 2) {

            pages.push('...')

        }


        for (
            let page = startPage;
            page <= endPage;
            page++
        ) {

            pages.push(page)

        }


        /*
         * Show right ellipsis.
         */

        if (
            endPage <
            totalPages - 1
        ) {

            pages.push('...')

        }


        /*
         * Always show last page.
         */

        pages.push(totalPages)


        return pages

    }, [
        totalPages,
        currentPage,
    ])


    /*
     * =========================================
     * Add Transaction
     * =========================================
     */

    function handleTransactionAdded(
        newTransaction
    ) {

        const card =
            cards.find(
                (item) =>
                    item.cardId ===
                    newTransaction.cardId
            )


        const formattedTransaction = {

            id:
            newTransaction.transactionId,

            cardId:
            newTransaction.cardId,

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


        setTransactions(
            (previous) => [
                ...previous,
                formattedTransaction,
            ]
        )


        /*
         * Go back to page 1 so that the newly
         * added transaction is immediately visible.
         */

        setCurrentPage(1)


        setShowAddForm(false)

    }


    /*
     * =========================================
     * Loading State
     * =========================================
     */

    if (loading) {

        return (

            <div className="transactions-page">

                <div className="page-message">

                    Loading transactions...

                </div>

            </div>

        )

    }


    /*
     * =========================================
     * Error State
     * =========================================
     */

    if (error) {

        return (

            <div className="transactions-page">

                <div className="page-error">

                    {error}

                </div>

            </div>

        )

    }


    /*
     * =========================================
     * Main Page
     * =========================================
     */

    return (

        <div className="transactions-page">


            {/* =====================================
                Page Header
            ===================================== */}

            <div className="transactions-heading">

                <div>

                    <h2>
                        Transactions
                    </h2>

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


            {/* =====================================
                Add Transaction Form
            ===================================== */}

            {showAddForm && (

                <div className="form-modal-overlay">

                    <div className="form-modal">

                        <AddTransactionForm
                            onCancel={() =>
                                setShowAddForm(false)
                            }
                            onTransactionAdded={
                                handleTransactionAdded
                            }
                            cards={cards}
                        />

                    </div>

                </div>

            )}


            {/* =====================================
                Summary
            ===================================== */}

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
                    value={
                        `₹${totalRefunds.toLocaleString(
                            'en-IN'
                        )}`
                    }
                    description="Total refunded amount"
                />


                <TransactionSummaryCard
                    title="Total Spend"
                    value={
                        `₹${totalSpend.toLocaleString(
                            'en-IN'
                        )}`
                    }
                    description="Total purchase amount"
                />

            </div>


            {/* =====================================
                Filters
            ===================================== */}

            <TransactionFilters
                searchTerm={searchTerm}
                setSearchTerm={
                    setSearchTerm
                }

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


            {/* =====================================
                Transaction Table
            ===================================== */}

            <TransactionTable
                transactions={
                    paginatedTransactions
                }
                detailed={true}
            />


            {/* =====================================
                Pagination
            ===================================== */}

            {sortedTransactions.length > 0 && (

                <div className="transaction-pagination">


                    {/* =============================
                        Result Count
                    ============================= */}

                    <div className="pagination-info">

                        Showing{' '}

                        <strong>
                            {startTransaction}
                        </strong>

                        {' '}–{' '}

                        <strong>
                            {endTransaction}
                        </strong>

                        {' '}of{' '}

                        <strong>
                            {sortedTransactions.length}
                        </strong>

                        {' '}transactions

                    </div>


                    {/* =============================
                        Pagination Controls
                    ============================= */}

                    <div className="pagination-controls">


                        <button
                            type="button"
                            className="pagination-button"
                            disabled={
                                currentPage === 1
                            }
                            onClick={() =>
                                setCurrentPage(
                                    (page) =>
                                        Math.max(
                                            page - 1,
                                            1
                                        )
                                )
                            }
                        >
                            Previous
                        </button>


                        {pageNumbers.map(
                            (page, index) => {

                                if (page === '...') {

                                    return (

                                        <span
                                            key={`ellipsis-${index}`}
                                            className="pagination-ellipsis"
                                        >
                                            ...
                                        </span>

                                    )

                                }


                                return (

                                    <button
                                        key={page}
                                        type="button"
                                        className={
                                            `pagination-button pagination-page-button ${
                                                currentPage === page
                                                    ? 'active'
                                                    : ''
                                            }`
                                        }
                                        onClick={() =>
                                            setCurrentPage(
                                                page
                                            )
                                        }
                                    >
                                        {page}
                                    </button>

                                )

                            }
                        )}


                        <button
                            type="button"
                            className="pagination-button"
                            disabled={
                                currentPage ===
                                totalPages
                            }
                            onClick={() =>
                                setCurrentPage(
                                    (page) =>
                                        Math.min(
                                            page + 1,
                                            totalPages
                                        )
                                )
                            }
                        >
                            Next
                        </button>

                    </div>

                </div>

            )}


            {/* =====================================
                No Filter Results
            ===================================== */}

            {sortedTransactions.length === 0 && (

                <div className="transaction-no-results">

                    <h3>
                        No transactions found
                    </h3>

                    <p>
                        Try changing your search
                        or filter selections.
                    </p>

                </div>

            )}

        </div>

    )

}


export default Transactions