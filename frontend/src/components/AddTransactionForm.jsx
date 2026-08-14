import { useState } from 'react'
import api from '../api/api'

function AddTransactionForm({
                                cards,
                                onCancel,
                                onTransactionAdded,
                            }) {

    const [formData, setFormData] = useState({
        cardId: '',
        transactionDate: '',
        merchantName: '',
        amount: '',
        transactionType: 'PURCHASE',
        category: 'OTHER',
        remarks: '',
    })

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')


    function handleChange(event) {

        const {
            name,
            value,
        } = event.target


        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }))
    }


    async function handleSubmit(event) {

        event.preventDefault()

        try {

            setLoading(true)
            setError('')


            const requestData = {

                cardId:
                    Number(
                        formData.cardId
                    ),

                transactionDate:
                formData.transactionDate,

                merchantName:
                formData.merchantName,

                amount:
                    Number(
                        formData.amount
                    ),

                transactionType:
                formData.transactionType,

                category:
                formData.category,

                remarks:
                formData.remarks,
            }


            const response =
                await api.post(
                    '/transactions',
                    requestData
                )


            console.log(
                'Transaction created:',
                response.data
            )


            alert(
                'Transaction added successfully.'
            )


            onTransactionAdded(
                response.data
            )

        } catch (error) {

            console.error(
                'Failed to add transaction:',
                error
            )


            setError(
                error.response?.data?.message ||
                'Unable to add transaction. Please try again.'
            )

        } finally {

            setLoading(false)

        }
    }


    return (

        <div className="transaction-form-container">

            <div className="transaction-form-header">

                <div>

                    <h3>
                        Add Transaction
                    </h3>

                    <p>
                        Enter the details of your credit
                        card transaction.
                    </p>

                </div>


                <button
                    type="button"
                    className="form-close-button"
                    onClick={onCancel}
                    disabled={loading}
                >
                    ×
                </button>

            </div>


            {error && (

                <div className="form-error">
                    {error}
                </div>

            )}


            <form onSubmit={handleSubmit}>

                <div className="transaction-form-grid">


                    {/* ==========================
                        Card
                    ========================== */}

                    <div className="form-field">

                        <label htmlFor="transaction-card">
                            Card
                        </label>

                        <select
                            id="transaction-card"
                            name="cardId"
                            value={formData.cardId}
                            onChange={handleChange}
                            required
                            disabled={loading}
                        >

                            <option value="">
                                Select card
                            </option>


                            {cards.map((card) => (

                                <option
                                    key={card.cardId}
                                    value={card.cardId}
                                >
                                    {card.cardName}
                                </option>

                            ))}

                        </select>

                    </div>


                    {/* ==========================
                        Transaction Date
                    ========================== */}

                    <div className="form-field">

                        <label htmlFor="transaction-date">
                            Transaction Date
                        </label>

                        <input
                            id="transaction-date"
                            name="transactionDate"
                            type="date"
                            value={
                                formData.transactionDate
                            }
                            onChange={handleChange}
                            required
                            disabled={loading}
                        />

                    </div>


                    {/* ==========================
                        Merchant Name
                    ========================== */}

                    <div className="form-field">

                        <label htmlFor="merchant-name">
                            Merchant Name
                        </label>

                        <input
                            id="merchant-name"
                            name="merchantName"
                            type="text"
                            value={
                                formData.merchantName
                            }
                            onChange={handleChange}
                            placeholder="e.g. Amazon"
                            required
                            disabled={loading}
                        />

                    </div>


                    {/* ==========================
                        Amount
                    ========================== */}

                    <div className="form-field">

                        <label htmlFor="transaction-amount">
                            Amount
                        </label>

                        <input
                            id="transaction-amount"
                            name="amount"
                            type="number"
                            min="0.01"
                            step="0.01"
                            value={
                                formData.amount
                            }
                            onChange={handleChange}
                            placeholder="e.g. 2500"
                            required
                            disabled={loading}
                        />

                    </div>


                    {/* ==========================
                        Transaction Type
                    ========================== */}

                    <div className="form-field">

                        <label htmlFor="transaction-type">
                            Transaction Type
                        </label>

                        <select
                            id="transaction-type"
                            name="transactionType"
                            value={
                                formData.transactionType
                            }
                            onChange={handleChange}
                            required
                            disabled={loading}
                        >

                            <option value="PURCHASE">
                                Purchase
                            </option>

                            <option value="REFUND">
                                Refund
                            </option>

                        </select>

                    </div>


                    {/* ==========================
                        Transaction Category
                    ========================== */}

                    <div className="form-field">

                        <label htmlFor="transaction-category">
                            Category
                        </label>

                        <select
                            id="transaction-category"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            required
                            disabled={loading}
                        >

                            <option value="SHOPPING">
                                Shopping
                            </option>

                            <option value="GROCERIES">
                                Groceries
                            </option>

                            <option value="FOOD">
                                Food
                            </option>

                            <option value="FUEL">
                                Fuel
                            </option>

                            <option value="TRAVEL">
                                Travel
                            </option>

                            <option value="FLIGHT">
                                Flight
                            </option>

                            <option value="HOTEL">
                                Hotel
                            </option>

                            <option value="BUS">
                                Bus
                            </option>

                            <option value="RAILWAY">
                                Railway
                            </option>

                            <option value="UTILITIES">
                                Bills / Utilities
                            </option>

                            <option value="GIFT_CARD">
                                Gift Card
                            </option>

                            <option value="ENTERTAINMENT">
                                Entertainment
                            </option>

                            <option value="INTERNATIONAL">
                                International
                            </option>

                            <option value="EDUCATION">
                                Education
                            </option>

                            <option value="HEALTHCARE">
                                Healthcare
                            </option>

                            <option value="INSURANCE">
                                Insurance
                            </option>

                            <option value="FASTAG">
                                FASTag
                            </option>

                            <option value="OTHER">
                                Other
                            </option>

                        </select>

                    </div>


                    {/* ==========================
                        Remarks
                    ========================== */}

                    <div className="form-field transaction-remarks-field">

                        <label htmlFor="transaction-remarks">
                            Remarks
                        </label>

                        <input
                            id="transaction-remarks"
                            name="remarks"
                            type="text"
                            value={
                                formData.remarks
                            }
                            onChange={handleChange}
                            placeholder="Optional remarks"
                            disabled={loading}
                        />

                    </div>

                </div>


                {/* ==========================
                    Form Actions
                ========================== */}

                <div className="form-actions">

                    <button
                        type="button"
                        className="cancel-button"
                        onClick={onCancel}
                        disabled={loading}
                    >
                        Cancel
                    </button>


                    <button
                        type="submit"
                        className="submit-button"
                        disabled={loading}
                    >

                        {loading
                            ? 'Adding Transaction...'
                            : 'Add Transaction'}

                    </button>

                </div>

            </form>

        </div>
    )
}

export default AddTransactionForm