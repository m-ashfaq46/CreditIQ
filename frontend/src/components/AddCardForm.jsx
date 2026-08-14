import { useEffect, useState } from 'react'
import api from '../api/api'

const USER_ID = 1

function AddCardForm({
                         onCancel,
                         onCardAdded,
                         cardToEdit,
                     }) {

    const isEditMode = Boolean(cardToEdit)

    const [formData, setFormData] = useState({
        bankName: '',
        cardName: '',
        totalLimit: '',
        statementDate: '',
        dueDate: '',
        annualFee: '',
        feeWaiverTarget: '',
        rewardProgramId: '',
        rewardProfile: '',
    })

    const [rewardPrograms, setRewardPrograms] = useState([])
    const [rewardProgramsLoading, setRewardProgramsLoading] = useState(false)

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')


    /*
     * =========================================================
     * Load active reward programs
     * =========================================================
     */

    useEffect(() => {

        async function loadRewardPrograms() {

            try {

                setRewardProgramsLoading(true)

                const response =
                    await api.get('/reward-programs')

                const activePrograms =
                    response.data.filter(
                        (program) =>
                            program.isActive === true
                    )

                setRewardPrograms(activePrograms)

            } catch (error) {

                console.error(
                    'Failed to load reward programs:',
                    error
                )

                setError(
                    'Unable to load reward programs. Please try again.'
                )

            } finally {

                setRewardProgramsLoading(false)

            }
        }

        loadRewardPrograms()

    }, [])


    /*
     * =========================================================
     * Populate form when editing
     * =========================================================
     */

    useEffect(() => {

        if (cardToEdit) {

            setFormData({

                bankName:
                    cardToEdit.bankName || '',

                cardName:
                    cardToEdit.cardName || '',

                totalLimit:
                    cardToEdit.totalLimit ?? '',

                statementDate:
                    cardToEdit.statementDate ?? '',

                dueDate:
                    cardToEdit.dueDate ?? '',

                annualFee:
                    cardToEdit.annualFee ?? '',

                feeWaiverTarget:
                    cardToEdit.feeWaiverTarget ?? '',

                rewardProgramId:
                    cardToEdit.rewardProgramId ?? '',

                rewardProfile:
                    cardToEdit.rewardProfile ?? '',
            })

        } else {

            setFormData({

                bankName: '',
                cardName: '',
                totalLimit: '',
                statementDate: '',
                dueDate: '',
                annualFee: '',
                feeWaiverTarget: '',
                rewardProgramId: '',
                rewardProfile: '',
            })

        }

    }, [cardToEdit])


    /*
     * =========================================================
     * Selected Reward Program
     * =========================================================
     */

    const selectedRewardProgram =
        rewardPrograms.find(
            (program) =>
                String(program.programId) ===
                String(formData.rewardProgramId)
        )


    /*
     * =========================================================
     * Determine whether Reward Profile is required
     *
     * Currently Amazon Pay ICICI is the first reward program
     * that uses PRIME / NON_PRIME profiles.
     *
     * We identify it from the reward-program name instead
     * of hardcoding a program ID.
     * =========================================================
     */

    const isAmazonPayProgram =
        selectedRewardProgram?.programName
            ?.toLowerCase()
            .includes('amazon pay icici')


    /*
     * =========================================================
     * Handle input changes
     * =========================================================
     */

    function handleChange(event) {

        const {
            name,
            value,
        } = event.target


        setFormData((previous) => ({

            ...previous,

            [name]: value,

        }))


        /*
         * If the selected reward program changes away from
         * Amazon Pay ICICI, clear the profile.
         *
         * This prevents accidentally sending PRIME/NON_PRIME
         * to another card.
         */
        if (
            name === 'rewardProgramId' &&
            !rewardPrograms.find(
                (program) =>
                    String(program.programId) ===
                    String(value)
            )?.programName
                ?.toLowerCase()
                .includes('amazon pay icici')
        ) {

            setFormData((previous) => ({

                ...previous,

                rewardProfile: '',

            }))

        }

        setError('')

    }


    /*
     * =========================================================
     * Submit
     * =========================================================
     */

    async function handleSubmit(event) {

        event.preventDefault()

        try {

            setLoading(true)
            setError('')


            const requestData = {

                bankName:
                formData.bankName,

                cardName:
                formData.cardName,

                userId:
                USER_ID,

                totalLimit:
                    Number(formData.totalLimit),

                statementDate:
                    Number(formData.statementDate),

                dueDate:
                    Number(formData.dueDate),

                annualFee:
                    Number(formData.annualFee),

                feeWaiverTarget:
                    Number(
                        formData.feeWaiverTarget
                    ),
            }


            /*
             * Send reward program only when selected.
             */
            if (formData.rewardProgramId) {

                requestData.rewardProgramId =
                    Number(
                        formData.rewardProgramId
                    )
            }


            /*
             * Send reward profile only for programs
             * that support a profile.
             */
            if (
                isAmazonPayProgram &&
                formData.rewardProfile
            ) {

                requestData.rewardProfile =
                    formData.rewardProfile
            }


            /*
             * Edit existing card
             */
            let response

            if (isEditMode) {

                response =
                    await api.put(
                        `/cards/${cardToEdit.cardId}`,
                        requestData
                    )

            } else {

                /*
                 * New card
                 */
                response =
                    await api.post(
                        '/cards',
                        requestData
                    )
            }


            console.log(
                isEditMode
                    ? 'Credit card updated:'
                    : 'Credit card created:',
                response.data
            )


            alert(
                isEditMode
                    ? 'Credit card updated successfully.'
                    : 'Credit card added successfully.'
            )


            if (onCardAdded) {

                onCardAdded(
                    response.data
                )

            }

        } catch (error) {

            console.error(
                isEditMode
                    ? 'Failed to update credit card:'
                    : 'Failed to add credit card:',
                error
            )


            setError(
                error.response?.data?.message ||
                (
                    isEditMode
                        ? 'Unable to update credit card. Please try again.'
                        : 'Unable to add credit card. Please try again.'
                )
            )

        } finally {

            setLoading(false)

        }
    }


    /*
     * =========================================================
     * Render
     * =========================================================
     */

    return (

        <div className="card-form-container">

            <div className="card-form-header">

                <div>

                    <h3>

                        {isEditMode
                            ? 'Edit Credit Card'
                            : 'Add Credit Card'}

                    </h3>

                    <p>

                        {isEditMode
                            ? 'Update the details of your credit card.'
                            : 'Enter the details of your credit card.'}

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

                <div className="form-grid">


                    {/* ==========================
                        Bank Name
                    ========================== */}

                    <div className="form-field">

                        <label htmlFor="bankName">
                            Bank Name
                        </label>

                        <input
                            id="bankName"
                            name="bankName"
                            type="text"
                            value={formData.bankName}
                            onChange={handleChange}
                            placeholder="e.g. HDFC Bank"
                            required
                            disabled={loading}
                        />

                    </div>


                    {/* ==========================
                        Card Name
                    ========================== */}

                    <div className="form-field">

                        <label htmlFor="cardName">
                            Card Name
                        </label>

                        <input
                            id="cardName"
                            name="cardName"
                            type="text"
                            value={formData.cardName}
                            onChange={handleChange}
                            placeholder="e.g. HDFC Millennia"
                            required
                            disabled={loading}
                        />

                    </div>


                    {/* ==========================
                        Total Credit Limit
                    ========================== */}

                    <div className="form-field">

                        <label htmlFor="totalLimit">
                            Total Credit Limit
                        </label>

                        <input
                            id="totalLimit"
                            name="totalLimit"
                            type="number"
                            min="0"
                            step="0.01"
                            value={formData.totalLimit}
                            onChange={handleChange}
                            placeholder="e.g. 150000"
                            required
                            disabled={loading}
                        />

                    </div>


                    {/* ==========================
                        Statement Date
                    ========================== */}

                    <div className="form-field">

                        <label htmlFor="statementDate">
                            Statement Date
                        </label>

                        <input
                            id="statementDate"
                            name="statementDate"
                            type="number"
                            min="1"
                            max="31"
                            value={formData.statementDate}
                            onChange={handleChange}
                            placeholder="e.g. 1"
                            required
                            disabled={loading}
                        />

                    </div>


                    {/* ==========================
                        Due Date
                    ========================== */}

                    <div className="form-field">

                        <label htmlFor="dueDate">
                            Due Date
                        </label>

                        <input
                            id="dueDate"
                            name="dueDate"
                            type="number"
                            min="1"
                            max="31"
                            value={formData.dueDate}
                            onChange={handleChange}
                            placeholder="e.g. 19"
                            required
                            disabled={loading}
                        />

                    </div>


                    {/* ==========================
                        Annual Fee
                    ========================== */}

                    <div className="form-field">

                        <label htmlFor="annualFee">
                            Annual Fee
                        </label>

                        <input
                            id="annualFee"
                            name="annualFee"
                            type="number"
                            min="0"
                            step="0.01"
                            value={formData.annualFee}
                            onChange={handleChange}
                            placeholder="e.g. 500"
                            required
                            disabled={loading}
                        />

                    </div>


                    {/* ==========================
                        Fee Waiver Target
                    ========================== */}

                    <div className="form-field">

                        <label htmlFor="feeWaiverTarget">
                            Fee Waiver Target
                        </label>

                        <input
                            id="feeWaiverTarget"
                            name="feeWaiverTarget"
                            type="number"
                            min="0"
                            step="0.01"
                            value={
                                formData.feeWaiverTarget
                            }
                            onChange={handleChange}
                            placeholder="e.g. 100000"
                            required
                            disabled={loading}
                        />

                    </div>


                    {/* ==========================
                        Reward Program
                    ========================== */}

                    <div className="form-field">

                        <label htmlFor="rewardProgramId">
                            Reward Program
                        </label>

                        <select
                            id="rewardProgramId"
                            name="rewardProgramId"
                            value={
                                formData.rewardProgramId
                            }
                            onChange={handleChange}
                            required={!isEditMode}
                            disabled={
                                loading ||
                                rewardProgramsLoading
                            }
                        >

                            <option value="">

                                {rewardProgramsLoading
                                    ? 'Loading reward programs...'
                                    : 'Select Reward Program'}

                            </option>


                            {rewardPrograms.map(
                                (program) => (

                                    <option
                                        key={
                                            program.programId
                                        }
                                        value={
                                            program.programId
                                        }
                                    >

                                        {program.programName}

                                        {program.programVersion
                                            ? ` (${program.programVersion})`
                                            : ''}

                                    </option>

                                )
                            )}

                        </select>

                    </div>


                    {/* ==========================
                        Reward Profile
                    ========================== */}

                    {isAmazonPayProgram && (

                        <div className="form-field">

                            <label htmlFor="rewardProfile">
                                Reward Profile
                            </label>

                            <select
                                id="rewardProfile"
                                name="rewardProfile"
                                value={
                                    formData.rewardProfile
                                }
                                onChange={handleChange}
                                required
                                disabled={loading}
                            >

                                <option value="">
                                    Select Reward Profile
                                </option>

                                <option value="PRIME">
                                    Prime
                                </option>

                                <option value="NON_PRIME">
                                    Non-Prime
                                </option>

                            </select>

                        </div>

                    )}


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
                        disabled={
                            loading ||
                            rewardProgramsLoading
                        }
                    >

                        {loading
                            ? (
                                isEditMode
                                    ? 'Updating Card...'
                                    : 'Adding Card...'
                            )
                            : (
                                isEditMode
                                    ? 'Update Card'
                                    : 'Add Card'
                            )}

                    </button>

                </div>

            </form>

        </div>
    )
}

export default AddCardForm