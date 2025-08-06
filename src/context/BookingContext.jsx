import { createContext, useContext, useEffect, useState } from "react";

const BookingContext = createContext();

export const useBooking = () => {
    return useContext(BookingContext);
};

export const BookingProvider = ({ children }) => {
    const [bookingDetails, setBookingDetails] = useState({
        schedule: null,
        selectedSeats: [],
        pickupPoint: '',
        dropOffPoint: '',
        passengers: [],
        totalPrice: 0
    });


    const clearBooking = () => {
        setBookingDetails({
            schedule: null,
            selectedSeats: [],
            pickupPoint: '',
            dropOffPoint: '',
            passengers: [],
            totalPrice: 0
        })
    }

    const amountUpdate = () => {
        const totalAmount = bookingDetails.selectedSeats.reduce((acc, seat) => acc + (seat.price + (seat.gst || 0)), 0);
        setBookingDetails({ ...bookingDetails, totalPrice: totalAmount })
    }

    useEffect(() => {
        amountUpdate();
    }, [bookingDetails.selectedSeats.length]);



    return (<BookingContext.Provider value={{ bookingDetails, setBookingDetails, clearBooking, amountUpdate}}>{children}</BookingContext.Provider>);
}
