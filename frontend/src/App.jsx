import { BrowserRouter, Routes, Route } from 'react-router-dom'

import './App.css'

import MainLayout from './layouts/MainLayout'

import Dashboard from './pages/Dashboard'
import Cards from './pages/Cards'
import Transactions from './pages/Transactions'
import Statements from './pages/Statements'
import Payments from './pages/Payments'
import Rewards from './pages/Rewards'
import Recommendations from './pages/Recommendations'


function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route element={<MainLayout />}>

                    <Route
                        path="/"
                        element={<Dashboard />}
                    />

                    <Route
                        path="/cards"
                        element={<Cards />}
                    />

                    <Route
                        path="/transactions"
                        element={<Transactions />}
                    />

                    <Route
                        path="/statements"
                        element={<Statements />}
                    />

                    <Route
                        path="/payments"
                        element={<Payments />}
                    />

                    <Route
                        path="/rewards"
                        element={<Rewards />}
                    />

                    <Route
                        path="/recommendations"
                        element={<Recommendations />}
                    />

                </Route>

            </Routes>

        </BrowserRouter>
    )
}


export default App