import { useEffect, useState } from 'react'
import axios from 'axios'

function AddPaymentForm({
                            statements,
                            selectedStatementId,
                            onCancel,
                            onSuccess,
                        }) {
    const [formData, setFormData] = useState({
        statementId: selectedStatementId || '',
        paymentAmount: '',
        paymentDate: '',
        remarks: '',
    })

    const [error, setError] = useState('')

    const [submitting, setSubmitting] = useState(false)

    useEffect(() => {
        setFormData((previous) => ({
            ...previous,
            statementId: selectedStatementId || '',
        }))
    }, [selectedStatementId])

    function handleChange(event) {
        const { name, value } = event.target

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }))

        setError('')
    }

    async function handleSubmit(event) {
        event.preventDefault()

        setError('')
        setSubmitting(true)

        try {
            const request = {
                statementId: Number(formData.statementId),
                paymentAmount: Number(formData.paymentAmount),
                paymentDate: formData.paymentDate,
                remarks: formData.remarks,
            }

            const response = await axios.post(
                'http://localhost:8081/api/v1/payments',
                request
            )

            console.log(
                'Payment created successfully:',
                response.data
            )

            alert('Payment made successfully.')

            if (onSuccess) {
                await onSuccess(response.data)
            }

        } catch (error) {
            console.error(
                'Failed to make payment:',
                error
            )

            const message =
                error.response?.data?.message ||
                'Unable to make payment. Please try again.'

            setError(message)

        } finally {
            setSubmitting(false)
        }
    }

    return (
        <div className="payment-form-container">

            <div className="payment-form-header">
                <div>
                    <h3>Make Payment</h3>

                    <p>
                        Enter the payment details.
                    </p>
                </div>

                <button
                    type="button"
                    className="form-close-button"
                    onClick={onCancel}
                    disabled={submitting}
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

                <div className="payment-form-grid">

                    <div className="form-field">
                        <label htmlFor="payment-statement">
                            Statement
                        </label>

                        <select
                            id="payment-statement"
                            name="statementId"
                            value={formData.statementId}
                            onChange={handleChange}
                            required
                            disabled={submitting}
                        >
                            <option value="">
                                Select statement
                            </option>

                            {statements.map(
                                (statement) => (
                                    <option
                                        key={
                                            statement.statementId
                                        }
                                        value={
                                            statement.statementId
                                        }
                                    >
                                        Statement #
                                        {
                                            statement.statementId
                                        } —{' '}
                                        {
                                            statement.cardName
                                        }
                                    </option>
                                )
                            )}
                        </select>
                    </div>

                    <div className="form-field">
                        <label htmlFor="payment-amount">
                            Payment Amount
                        </label>

                        <input
                            id="payment-amount"
                            name="paymentAmount"
                            type="number"
                            min="0.01"
                            step="0.01"
                            value={
                                formData.paymentAmount
                            }
                            onChange={handleChange}
                            placeholder="e.g. 5000"
                            required
                            disabled={submitting}
                        />
                    </div>

                    <div className="form-field">
                        <label htmlFor="payment-date">
                            Payment Date
                        </label>

                        <input
                            id="payment-date"
                            name="paymentDate"
                            type="date"
                            value={
                                formData.paymentDate
                            }
                            onChange={handleChange}
                            required
                            disabled={submitting}
                        />
                    </div>

                    <div className="form-field payment-remarks-field">
                        <label htmlFor="payment-remarks">
                            Remarks
                        </label>

                        <input
                            id="payment-remarks"
                            name="remarks"
                            type="text"
                            value={
                                formData.remarks
                            }
                            onChange={handleChange}
                            placeholder="e.g. Full statement payment"
                            disabled={submitting}
                        />
                    </div>

                </div>

                <div className="form-actions">

                    <button
                        type="button"
                        className="cancel-button"
                        onClick={onCancel}
                        disabled={submitting}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="submit-button"
                        disabled={submitting}
                    >
                        {submitting
                            ? 'Processing...'
                            : 'Make Payment'}
                    </button>

                </div>

            </form>
        </div>
    )
}

export default AddPaymentForm