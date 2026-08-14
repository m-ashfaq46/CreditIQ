import { NavLink } from 'react-router-dom'

function Sidebar() {

    return (

        <aside className="sidebar">

            <div className="sidebar-logo">

                <h1>
                    CreditIQ
                </h1>

            </div>


            <nav className="sidebar-nav">

                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        isActive ? 'active' : ''
                    }
                >
                    Dashboard
                </NavLink>


                <NavLink
                    to="/cards"
                    className={({ isActive }) =>
                        isActive ? 'active' : ''
                    }
                >
                    Credit Cards
                </NavLink>


                <NavLink
                    to="/transactions"
                    className={({ isActive }) =>
                        isActive ? 'active' : ''
                    }
                >
                    Transactions
                </NavLink>


                <NavLink
                    to="/statements"
                    className={({ isActive }) =>
                        isActive ? 'active' : ''
                    }
                >
                    Statements
                </NavLink>


                <NavLink
                    to="/payments"
                    className={({ isActive }) =>
                        isActive ? 'active' : ''
                    }
                >
                    Payments
                </NavLink>


                <NavLink
                    to="/rewards"
                    className={({ isActive }) =>
                        isActive ? 'active' : ''
                    }
                >
                    Rewards
                </NavLink>


                <NavLink
                    to="/recommendations"
                    className={({ isActive }) =>
                        isActive ? 'active' : ''
                    }
                >
                    Recommendations
                </NavLink>

            </nav>

        </aside>
    )
}

export default Sidebar