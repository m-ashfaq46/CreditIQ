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
    }

    const pageTitle = pageTitles[location.pathname] || 'CreditIQ'

    return (
        <header className="header">
            <div className="header-title">
                <h2>{pageTitle}</h2>
            </div>

            <div className="header-user">
                <span>Welcome</span>
                <span>👤</span>
            </div>
        </header>
    )
}

export default Header