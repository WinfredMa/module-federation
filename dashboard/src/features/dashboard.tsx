import {lazy, Suspense } from 'react'
const ETF = lazy(() => import('etf/home'))
const Dashboard = () => {
    return (
        <div>
            <h1>Dashboard</h1>
            <Suspense fallback="Loading...">
                <ETF />
            </Suspense>
        </div>
    )
}

export default Dashboard