import { useLocation } from 'react-router-dom'

function Header() {

    const location = useLocation()

    const pageTitles = {
        '/': 'Dashboard',
        '/cards': 'Credit Cards',
        '/transactions': 'Transactions',
        '/statements': 'Statements',
        '/payments': 'Payments',
        '/rewards': 'Rewards',
        '/recommendations': 'Recommendations',
    }

    const pageTitle =
        pageTitles[location.pathname] || 'CreditIQ'

    return (
        <header className="header">

            <div className="header-title">
                <h2>
                    CreditIQ
                </h2>
            </div>


            <div className="header-user">

                <span className="header-welcome">
                    Welcome
                </span>

                <button
                    type="button"
                    className="header-profile-button"
                    aria-label="User profile"
                    title="Profile"
                >
                    <span className="header-profile-icon">
                        👤
                    </span>
                </button>

            </div>

        </header>
    )
}

export default Header