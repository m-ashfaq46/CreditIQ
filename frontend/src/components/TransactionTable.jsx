import { useNavigate } from 'react-router-dom'

function TransactionTable({
                              transactions,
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
                            (transaction) => (

                                <tr
                                    key={
                                        transaction.id
                                    }
                                >

                                    <td>
                                        {
                                            transaction.date
                                        }
                                    </td>


                                    <td className="merchant-name">

                                        {
                                            transaction.merchant
                                        }

                                    </td>


                                    {detailed && (

                                        <td>

                                            {
                                                transaction.cardName ||
                                                `Card ${transaction.cardId}`
                                            }

                                        </td>

                                    )}


                                    <td>

                                        {
                                            transaction.category
                                        }

                                    </td>


                                    <td>

                                        <span
                                            className={`transaction-type ${transaction.type.toLowerCase()}`}
                                        >

                                            {
                                                transaction.type
                                            }

                                        </span>

                                    </td>


                                    <td className="transaction-amount">

                                        ₹
                                        {Number(
                                            transaction.amount
                                        ).toLocaleString(
                                            'en-IN',
                                            {
                                                minimumFractionDigits: 2,
                                                maximumFractionDigits: 2,
                                            }
                                        )}

                                    </td>


                                    {detailed && (

                                        <td className="transaction-rewards">

                                            <strong>

                                                {
                                                    transaction.rewardQuantity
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
                        )

                    )}

                    </tbody>

                </table>

            </div>

        </div>

    )

}

export default TransactionTable