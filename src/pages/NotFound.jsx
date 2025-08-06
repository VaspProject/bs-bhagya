import React from 'react'
import MasterLayout from '../layouts/MasterLayout'

const NotFound = () => {
    return (
        <MasterLayout>
            <div className='min-h-[75vh] flex justify-center items-center'>
                <div className="text-center text-slate-200">
                    <h3 className="text-5xl font-bold">404 | Page Not Found</h3>
                </div>
            </div>
        </MasterLayout>
    )
}

export default NotFound