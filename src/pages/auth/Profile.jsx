import React from 'react'
import AuthenticatedLayout from '../../layouts/AuthenticatedLayout'
import { useAuth } from '../../context/AuthContext';

const Profile = () => {
    const { user } = useAuth();

    return (
        <AuthenticatedLayout section={'profile'}>
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
                    <div className="p-4 sm:p-8 bg-white shadow sm:rounded-lg">
                        {/* update profile information */}
                        <section className="max-w-xl">
                            <header>
                                <h2 className="text-lg font-medium text-gray-900">Profile Information</h2>

                                <p className="mt-1 text-sm text-gray-600">
                                    Update your account's profile information and email address.
                                </p>
                            </header>
                            <form>
                                {/*  */}
                            </form>
                        </section>
                      
                    </div>

                    <div className="p-4 sm:p-8 bg-white shadow sm:rounded-lg">
                        <section className="max-w-xl">
                            <header>
                                <h2 className="text-lg font-medium text-gray-900">Update Phone Number</h2>
                                <p className="mt-1 text-sm text-gray-600">
                                    Your new phone number will be verified using one time password.
                                </p>
                            </header>

                        </section>
                    </div>

                    <div className="p-4 sm:p-8 bg-white shadow sm:rounded-lg">
                        <section className="max-w-xl">
                            <header>
                                <h2 className="text-lg font-medium text-gray-900">Delete Account</h2>

                                <p className="mt-1 text-sm text-gray-600">
                                    Once your account is deleted, all of its resources and data will be permanently deleted. Before
                                    deleting your account, please download any data or information that you wish to retain.
                                </p>
                            </header>
                            {/*  */}
                        </section>

                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    )
}

export default Profile