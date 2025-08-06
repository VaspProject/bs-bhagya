import React, { useEffect, useState } from 'react'
import AuthenticatedLayout from '../../layouts/AuthenticatedLayout'
import { useAuth } from '../../context/AuthContext';
import { getData } from '../../config/api/utilities';
import BookingCard from '../../components/booking/details/BookingCard';
import { Stack, TextInput } from '@mantine/core';

const BookingList = () => {
    const { user, loading } = useAuth();
    const [items, setItems] = useState([]);
    const [searchText, setSearchText] = useState("");
    const [subloading, setLoading] = useState(loading);

    const loadItems = async () => {
        setLoading(true);
        const response = await getData('auth/bookings');
        if (response) {
            setItems(response);
            setLoading(false);
        }
    }

    useEffect(() => {
        if (user) {
            loadItems();
        }
    }, [user])


    return (
        <AuthenticatedLayout section={'tickets'}>
            {subloading ? <div className="h-2 w-full bg-gradient-to-r from-red-500 via-green-500 to-blue-500 bg-[length:200%_200%] animate-gradientMove" /> : null}
            <div className='min-h-[75vh] max-w-7xl mx-auto px-2'>
                <h3 className="text-3xl">My Trips</h3>

                <div className="my-6 text-slate-200 bg-white">
                    <TextInput
                        value={searchText}
                        placeholder='Search by ticket'
                        onChange={(event) => setSearchText(event.currentTarget.value)}
                    />
                </div>
                
                <Stack mb={96}>
                    {(!subloading && !items) ? (
                        <div className="p-4 sm:p-8 bg-white shadow sm:rounded-lg">
                            <span>No Ticket Found</span>
                        </div>
                    ) : items.map((item, i) => {
                        if (!item.confirmed) {
                            return null;
                        }
                        let details = JSON.parse(item.confirm_response);
                        return (
                            <BookingCard key={i} booking={details.ticket_details} payment={item.paymentdetails}/>
                        );
                    })}
                </Stack>
            </div>
        </AuthenticatedLayout>
    )
}

export default BookingList