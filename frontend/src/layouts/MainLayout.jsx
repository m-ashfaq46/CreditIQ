import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import { Outlet, useLocation } from 'react-router-dom'

function MainLayout() {

    const location = useLocation()

    return (
        <div className="app-layout">

            <Sidebar />

            <div className="main-section">

                <Header />

                <main className="page-content">

                    <div
                        key={location.pathname}
                        className="page-transition"
                    >
                        <Outlet />
                    </div>

                </main>

            </div>

        </div>
    )
}

export default MainLayout