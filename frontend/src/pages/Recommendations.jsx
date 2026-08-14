import { useState } from 'react'
import api from '../api/api'

const categories = [
    {
        value: 'SHOPPING',
        label: 'Shopping',
    },
    {
        value: 'GROCERIES',
        label: 'Groceries',
    },
    {
        value: 'FOOD',
        label: 'Food',
    },
    {
        value: 'FUEL',
        label: 'Fuel',
    },
    {
        value: 'TRAVEL',
        label: 'Travel',
    },
    {
        value: 'FLIGHT',
        label: 'Flight',
    },
    {
        value: 'HOTEL',
        label: 'Hotel',
    },
    {
        value: 'BUS',
        label: 'Bus',
    },
    {
        value: 'RAILWAY',
        label: 'Railway',
    },
    {
        value: 'UTILITIES',
        label: 'Bills / Utilities',
    },
    {
        value: 'GIFT_CARD',
        label: 'Gift Card',
    },
    {
        value: 'ENTERTAINMENT',
        label: 'Entertainment',
    },
    {
        value: 'INTERNATIONAL',
        label: 'International',
    },
    {
        value: 'EDUCATION',
        label: 'Education',
    },
    {
        value: 'HEALTHCARE',
        label: 'Healthcare',
    },
    {
        value: 'INSURANCE',
        label: 'Insurance',
    },
    {
        value: 'FASTAG',
        label: 'FASTag',
    },
    {
        value: 'OTHER',
        label: 'Other',
    },
]


function Recommendations() {

    const [formData, setFormData] = useState({
        merchantName: '',
        category: 'SHOPPING',
        amount: '',
    })

    const [recommendations, setRecommendations] =
        useState([])

    const [loading, setLoading] =
        useState(false)

    const [error, setError] =
        useState('')


    function handleChange(event) {

        const {
            name,
            value,
        } = event.target


        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }))


        setError('')
    }


    async function handleSubmit(event) {

        event.preventDefault()

        try {

            setLoading(true)
            setError('')
            setRecommendations([])


            const requestData = {

                merchantName:
                formData.merchantName,

                category:
                formData.category,

                amount:
                    Number(
                        formData.amount
                    ),
            }


            const response =
                await api.post(
                    '/recommendations',
                    requestData
                )


            setRecommendations(
                response.data
            )

        } catch (error) {

            console.error(
                'Failed to get recommendations:',
                error
            )


            setError(
                error.response?.data?.message ||
                'Unable to get card recommendations. Please try again.'
            )

        } finally {

            setLoading(false)

        }
    }


    function formatCurrency(value) {

        return Number(value || 0).toLocaleString(
            'en-IN',
            {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
            }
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
                        Card Recommendations
                    </h2>

                    <p>
                        Find the best credit card for
                        your transaction.
                    </p>

                </div>

            </div>


            {/* =========================================
                Recommendation Form
            ========================================= */}

            <div className="dashboard-card">

                <div className="dashboard-card-header">

                    <div>

                        <p className="dashboard-card-label">
                            Transaction Details
                        </p>

                        <h3>
                            Find the best card
                        </h3>

                    </div>

                </div>


                <form onSubmit={handleSubmit}>

                    <div className="transaction-form-grid">


                        {/* Merchant */}

                        <div className="form-field">

                            <label htmlFor="recommendation-merchant">
                                Merchant Name
                            </label>

                            <input
                                id="recommendation-merchant"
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


                        {/* Amount */}

                        <div className="form-field">

                            <label htmlFor="recommendation-amount">
                                Amount
                            </label>

                            <input
                                id="recommendation-amount"
                                name="amount"
                                type="number"
                                min="0.01"
                                step="0.01"
                                value={
                                    formData.amount
                                }
                                onChange={handleChange}
                                placeholder="e.g. 1000"
                                required
                                disabled={loading}
                            />

                        </div>


                        {/* Category */}

                        <div className="form-field">

                            <label htmlFor="recommendation-category">
                                Category
                            </label>

                            <select
                                id="recommendation-category"
                                name="category"
                                value={
                                    formData.category
                                }
                                onChange={handleChange}
                                required
                                disabled={loading}
                            >

                                {categories.map(
                                    (category) => (

                                        <option
                                            key={
                                                category.value
                                            }
                                            value={
                                                category.value
                                            }
                                        >
                                            {category.label}
                                        </option>

                                    )
                                )}

                            </select>

                        </div>


                    </div>


                    {error && (

                        <div className="form-error">

                            {error}

                        </div>

                    )}


                    <div className="form-actions">

                        <button
                            type="submit"
                            className="submit-button"
                            disabled={loading}
                        >

                            {loading
                                ? 'Finding Best Cards...'
                                : 'Get Recommendations'}

                        </button>

                    </div>

                </form>

            </div>


            {/* =========================================
                Results
            ========================================= */}

            {recommendations.length > 0 && (

                <div className="recommendation-results">

                    <div className="page-section-header">

                        <div>

                            <h3>
                                Recommended Cards
                            </h3>

                            <p>
                                Cards ranked by expected
                                reward value.
                            </p>

                        </div>

                    </div>


                    <div className="recommendation-list">

                        {recommendations.map(
                            (recommendation, index) => (

                                <div
                                    className={
                                        index === 0
                                            ? 'dashboard-card recommendation-card best-recommendation'
                                            : 'dashboard-card recommendation-card'
                                    }
                                    key={
                                        recommendation.cardId
                                    }
                                >

                                    <div className="recommendation-card-main">

                                        <div>

                                            {index === 0 && (

                                                <p className="recommendation-best-label">
                                                    BEST RECOMMENDATION
                                                </p>

                                            )}

                                            <h3>
                                                {
                                                    recommendation.cardName
                                                }
                                            </h3>

                                            <p className="recommendation-rank">
                                                Rank #{index + 1}
                                            </p>

                                        </div>


                                        <div className="recommendation-reward">

                                            <div>

                                                <span>
                                                    Reward Units
                                                </span>

                                                <strong>
                                                    {
                                                        recommendation.rewardQuantity
                                                    }
                                                </strong>

                                            </div>


                                            <div>

                                                <span>
                                                    Monetary Value
                                                </span>

                                                <strong>
                                                    ₹
                                                    {formatCurrency(
                                                        recommendation.rewardValue
                                                    )}
                                                </strong>

                                            </div>

                                        </div>

                                    </div>

                                </div>

                            )
                        )}

                    </div>

                </div>

            )}


            {/* =========================================
                No Results
            ========================================= */}

            {!loading &&
                recommendations.length === 0 &&
                !error && (

                    <div className="dashboard-card recommendation-empty">

                        <h3>
                            No recommendations yet
                        </h3>

                        <p>
                            Enter your transaction details
                            above to see which card gives
                            you the best reward.
                        </p>

                    </div>

                )}

        </div>
    )
}


export default Recommendations