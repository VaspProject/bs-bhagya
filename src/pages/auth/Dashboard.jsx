import React from 'react'
import AuthenticatedLayout from '../../layouts/AuthenticatedLayout'

const Dashboard = () => {
    return (
        <AuthenticatedLayout section={'dashboard'}>
            <div className="">Dashboard</div>
        </AuthenticatedLayout>
    )
}

export default Dashboard