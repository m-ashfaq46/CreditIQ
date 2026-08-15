import { useNavigate } from 'react-router-dom'

function TransactionTable({
                              transactions = [],
                              detailed = false,
                          }) {

    const navigate = useNavigate()


    function handleViewAll() {

        navigate('/transactions')

    }


    return (

        <div className="transaction-card">


            {/* ==========================
                Header
            ========================== */}

            <div className="transaction-card-header">

                <div>

                    <p className="dashboard-card-label">

                        {detailed
                            ? 'All Transactions'
                            : 'Recent Transactions'}

                    </p>


                    <h3>

                        {detailed
                            ? 'Transaction history'
                            : 'Latest activity'}

                    </h3>

                </div>


                {/* ==========================
                    View All Button
                ========================== */}

                {!detailed && (

                    <button
                        type="button"
                        className="view-all-button"
                        onClick={handleViewAll}
                    >
                        View All
                    </button>

                )}

            </div>


            {/* ==========================
                Transaction Table
            ========================== */}

            <div className="transaction-table-wrapper">

                <table className="transaction-table">

                    <thead>

                    <tr>

                        <th>
                            Date
                        </th>

                        <th>
                            Merchant
                        </th>


                        {detailed && (

                            <th>
                                Card
                            </th>

                        )}


                        <th>
                            Category
                        </th>

                        <th>
                            Type
                        </th>

                        <th>
                            Amount
                        </th>


                        {detailed && (

                            <th>
                                Rewards
                            </th>

                        )}

                    </tr>

                    </thead>


                    <tbody>

                    {transactions.length === 0 ? (

                        <tr>

                            <td
                                colSpan={
                                    detailed
                                        ? 7
                                        : 5
                                }
                                className="empty-table-message"
                            >
                                No transactions found.
                            </td>

                        </tr>

                    ) : (

                        transactions.map(
                            (transaction, index) => {

                                /*
                                 * Some transaction records may not
                                 * contain a type. Never allow that
                                 * to crash the entire Dashboard.
                                 */
                                const transactionType =
                                    transaction.type || ''

                                const transactionTypeClass =
                                    transactionType
                                        .toLowerCase()


                                return (

                                    <tr
                                        key={
                                            transaction.id ||
                                            transaction.transactionId ||
                                            `${transaction.cardId}-${transaction.date}-${index}`
                                        }
                                    >

                                        {/* ==========================
                                            Date
                                        ========================== */}

                                        <td>

                                            {
                                                transaction.date ||
                                                transaction.transactionDate ||
                                                '-'
                                            }

                                        </td>


                                        {/* ==========================
                                            Merchant
                                        ========================== */}

                                        <td className="merchant-name">

                                            {
                                                transaction.merchant ||
                                                transaction.merchantName ||
                                                '-'
                                            }

                                        </td>


                                        {/* ==========================
                                            Card
                                        ========================== */}

                                        {detailed && (

                                            <td>

                                                {
                                                    transaction.cardName ||
                                                    `Card ${transaction.cardId}`
                                                }

                                            </td>

                                        )}


                                        {/* ==========================
                                            Category
                                        ========================== */}

                                        <td>

                                            {
                                                transaction.category ||
                                                '-'
                                            }

                                        </td>


                                        {/* ==========================
                                            Transaction Type
                                        ========================== */}

                                        <td>

                                            {transactionType ? (

                                                <span
                                                    className={`transaction-type ${transactionTypeClass}`}
                                                >

                                                    {
                                                        transactionType
                                                    }

                                                </span>

                                            ) : (

                                                <span
                                                    className="transaction-type"
                                                >
                                                    -
                                                </span>

                                            )}

                                        </td>


                                        {/* ==========================
                                            Amount
                                        ========================== */}

                                        <td className="transaction-amount">

                                            ₹
                                            {Number(
                                                transaction.amount || 0
                                            ).toLocaleString(
                                                'en-IN',
                                                {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2,
                                                }
                                            )}

                                        </td>


                                        {/* ==========================
                                            Rewards
                                        ========================== */}

                                        {detailed && (

                                            <td className="transaction-rewards">

                                                <strong>

                                                    {
                                                        transaction.rewardQuantity ??
                                                        0
                                                    }

                                                </strong>


                                                <span>

                                                    ₹
                                                    {Number(
                                                        transaction.rewardValue || 0
                                                    ).toLocaleString(
                                                        'en-IN',
                                                        {
                                                            minimumFractionDigits: 2,
                                                            maximumFractionDigits: 2,
                                                        }
                                                    )}

                                                </span>

                                            </td>

                                        )}

                                    </tr>

                                )

                            }
                        )

                    )}

                    </tbody>

                </table>

            </div>

        </div>

    )

}

export default TransactionTable