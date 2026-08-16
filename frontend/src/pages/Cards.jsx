import { useEffect, useState } from 'react'
import api from '../api/api'
import AddCardForm from '../components/AddCardForm'

function CreditCards() {

    const [cards, setCards] = useState([])

    const [loading, setLoading] =
        useState(true)

    const [error, setError] =
        useState('')

    const [showCardForm, setShowCardForm] =
        useState(false)

    const [cardToEdit, setCardToEdit] =
        useState(null)

    const [deletingCardId, setDeletingCardId] =
        useState(null)

    const userId = 1


    // ==========================
    // Fetch Cards
    // ==========================

    async function fetchCards() {

        try {

            setLoading(true)
            setError('')

            const response =
                await api.get(
                    `/cards/user/${userId}`
                )

            setCards(response.data)

        } catch (error) {

            console.error(
                'Failed to fetch credit cards:',
                error
            )

            setError(
                'Unable to load credit cards. Please make sure the backend is running.'
            )

        } finally {

            setLoading(false)

        }
    }


    // ==========================
    // Initial Load
    // ==========================

    useEffect(() => {

        fetchCards()

    }, [])


    // ==========================
    // Add / Edit Success
    // ==========================

    async function handleCardAdded() {

        setShowCardForm(false)

        setCardToEdit(null)

        await fetchCards()

    }


    // ==========================
    // Open Add Form
    // ==========================

    function handleAddCard() {

        setCardToEdit(null)

        setShowCardForm(true)

    }


    // ==========================
    // Open Edit Form
    // ==========================

    function handleEditCard(card) {

        setCardToEdit(card)

        setShowCardForm(true)

    }


    // ==========================
    // Close Form
    // ==========================

    function handleCancelForm() {

        setShowCardForm(false)

        setCardToEdit(null)

    }


    // ==========================
    // Delete Card
    // ==========================

    async function handleDeleteCard(card) {

        const confirmed =
            window.confirm(
                `Are you sure you want to delete ${card.cardName} (${card.bankName})?`
            )

        if (!confirmed) {
            return
        }

        try {

            setDeletingCardId(
                card.cardId
            )

            setError('')

            await api.delete(
                `/cards/${card.cardId}`
            )

            alert(
                'Credit card deleted successfully.'
            )

            await fetchCards()

        } catch (error) {

            console.error(
                'Failed to delete credit card:',
                error
            )

            setError(
                error.response?.data?.message ||
                'Unable to delete credit card. Please try again.'
            )

        } finally {

            setDeletingCardId(null)

        }
    }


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


    // ==========================
    // Utilization
    // ==========================

    function calculateUtilization(
        totalLimit,
        availableLimit
    ) {

        if (
            !totalLimit ||
            totalLimit <= 0
        ) {

            return 0

        }

        const usedAmount =
            Number(totalLimit) -
            Number(availableLimit)

        return (
            (
                usedAmount /
                Number(totalLimit)
            ) * 100
        )

    }


    return (

        <div className="credit-cards-page">


            {/* ==========================
                Page Heading
            ========================== */}

            <div className="credit-cards-heading">

                <div>

                    <h2>
                        Credit Cards
                    </h2>

                    <p>
                        Manage and monitor your credit card portfolio.
                    </p>

                </div>


                <button
                    type="button"
                    className="submit-button"
                    onClick={handleAddCard}
                >
                    + Add Credit Card
                </button>

            </div>


            {/* ==========================
                Add / Edit Form
            ========================== */}

            {showCardForm && (

                <div className="form-modal-overlay">

                    <div className="form-modal">

                        <AddCardForm

                            cardToEdit={
                                cardToEdit
                            }

                            onCancel={
                                handleCancelForm
                            }

                            onCardAdded={
                                handleCardAdded
                            }

                        />

                    </div>

                </div>

            )}


            {/* ==========================
                Loading
            ========================== */}

            {loading && (

                <div className="dashboard-loading">

                    Loading credit cards...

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
                cards.length === 0 && (

                    <div className="credit-cards-empty">

                        <h3>
                            No credit cards found
                        </h3>

                        <p>
                            Add a credit card to start
                            managing your portfolio.
                        </p>

                    </div>

                )}


            {/* ==========================
                Credit Cards
            ========================== */}

            {!loading &&
                !error &&
                cards.length > 0 && (

                    <div className="credit-cards-grid">

                        {cards.map((card) => {

                            const utilization =
                                calculateUtilization(
                                    card.totalLimit,
                                    card.availableLimit
                                )

                            const usedAmount =
                                Number(
                                    card.totalLimit
                                ) -
                                Number(
                                    card.availableLimit
                                )

                            const isDeleting =
                                deletingCardId ===
                                card.cardId

                            return (

                                <div
                                    key={
                                        card.cardId
                                    }
                                    className="credit-card-item"
                                >


                                    {/* ==========================
                                        Header
                                    ========================== */}

                                    <div className="credit-card-item-header">

                                        <div>

                                            <span className="credit-card-bank">

                                                {
                                                    card.bankName
                                                }

                                            </span>

                                            <h3>

                                                {
                                                    card.cardName
                                                }

                                            </h3>

                                        </div>


                                        <span className="credit-card-id">

                                            Card #
                                            {
                                                card.cardId
                                            }

                                        </span>

                                    </div>


                                    {/* ==========================
                                        Credit Limit
                                    ========================== */}

                                    <div className="credit-card-limit">

                                        <div>

                                            <span>
                                                Total Credit Limit
                                            </span>

                                            <strong>

                                                {formatCurrency(
                                                    card.totalLimit
                                                )}

                                            </strong>

                                        </div>


                                        <div>

                                            <span>
                                                Available Credit
                                            </span>

                                            <strong>

                                                {formatCurrency(
                                                    card.availableLimit
                                                )}

                                            </strong>

                                        </div>

                                    </div>


                                    {/* ==========================
                                        Utilization
                                    ========================== */}

                                    <div className="credit-card-utilization">

                                        <div className="credit-card-utilization-header">

                                            <span>
                                                Credit Utilization
                                            </span>

                                            <strong>

                                                {utilization.toFixed(
                                                    2
                                                )}
                                                %

                                            </strong>

                                        </div>


                                        <div className="credit-card-utilization-bar">

                                            <div
                                                className="credit-card-utilization-fill"
                                                style={{
                                                    width: `${Math.min(
                                                        utilization,
                                                        100
                                                    )}%`,
                                                }}
                                            />

                                        </div>


                                        <p>

                                            {formatCurrency(
                                                usedAmount
                                            )}

                                            {' '}
                                            currently used

                                        </p>

                                    </div>


                                    {/* ==========================
                                        Rewards
                                    ========================== */}

                                    <div className="credit-card-rewards">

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
                                                Reward Value
                                            </span>

                                            <strong>

                                                {formatCurrency(
                                                    card.rewardValueBalance
                                                )}

                                            </strong>

                                        </div>

                                    </div>


                                    {/* ==========================
                                        Statement Information
                                    ========================== */}

                                    <div className="credit-card-statement">

                                        <div>

                                            <span>
                                                Statement Date
                                            </span>

                                            <strong>

                                                {
                                                    card.statementDate
                                                }

                                                {' '}
                                                of every month

                                            </strong>

                                        </div>


                                        <div>

                                            <span>
                                                Due Date
                                            </span>

                                            <strong>

                                                {
                                                    card.dueDate
                                                }

                                                {' '}
                                                of every month

                                            </strong>

                                        </div>

                                    </div>


                                    {/* ==========================
                                        Actions
                                    ========================== */}

                                    <div className="credit-card-actions">

                                        <button
                                            type="button"
                                            className="edit-button"
                                            onClick={() =>
                                                handleEditCard(
                                                    card
                                                )
                                            }
                                            disabled={
                                                isDeleting
                                            }
                                        >
                                            Edit Card
                                        </button>


                                        <button
                                            type="button"
                                            className="delete-button"
                                            onClick={() =>
                                                handleDeleteCard(
                                                    card
                                                )
                                            }
                                            disabled={
                                                isDeleting
                                            }
                                        >
                                            {isDeleting
                                                ? 'Deleting...'
                                                : 'Delete Card'}
                                        </button>

                                    </div>

                                </div>

                            )

                        })}

                    </div>

                )}

        </div>

    )
}

export default CreditCards