import React, { useEffect, useState } from 'react'
import SingleSeat from '../icons/SingleSeat';
import Sleeper from '../icons/Sleeper';
import { useBooking } from '../../context/BookingContext';


const SeatItem = (props) => {

    const { number, price=0, gst=0, identifier, isAvailable, isLadies, isLast, isGents, indicated = false } = props;
    const { bookingDetails, setBookingDetails } = useBooking();
    const [isSelected, setIsSelected] = useState(false);


    const onClick = () => {
        if (isAvailable) {
            if(!isSelected && bookingDetails.selectedSeats.length >= 6){
                alert("sorry ! can't add more than 6 passenger");
                return;
            }
            let selectedSeatsList = bookingDetails.selectedSeats;

            if(!isSelected){
                const seat = {
                    number: number,
                    price: price,
                    gst: gst,
                    isLadies: isLadies,
                    isGents: isGents
                };
                if (!selectedSeatsList.some(selectedSeat => selectedSeat.number === number)) {
                    selectedSeatsList.push(seat);
                }
                setBookingDetails({ ...bookingDetails, selectedSeats: selectedSeatsList });
            }else{
                selectedSeatsList = selectedSeatsList.filter(selectedSeat => selectedSeat.number !== number);
                setBookingDetails({ ...bookingDetails, selectedSeats: selectedSeatsList });
            }
        }
    }

    useEffect(() => {
        let selectedSeatsList = bookingDetails.selectedSeats;
        if (selectedSeatsList.some(selectedSeat => selectedSeat.number === number)) {
            setIsSelected(true);
        }else{
            setIsSelected(false);
        }
    }, [bookingDetails.selectedSeats.length]);


    useEffect(() => {
        if (isSelected) {
            setIsSelected(false);
            setBookingDetails({ ...bookingDetails, selectedSeats: [], totalPrice: 0 });
        }
    }, [bookingDetails.schedule])


    const singleSeatItems = ['singleSeat', 'seater', 'saloncama', 'black', 'camaSuite', 'camavip', 'clasico', 'comunCon', 'compartido', 'comun', 'comunConAire', 'camaEjecutivo', 'economyClass', 'salonCama', 'Ejecutivo', 'exclusivo', 'unReservableSeat', 'noPushBack', 'pushBack', 'premium', 'premiumPromo', 'pullman', 'salon', 'salonCamaPromo', 'salonmixto', 'sca', 'semiCama', 'semiexclusivo', 'semicamaPromo', 'sp', 'suitecama', 'sx', 'windowSingleLower', 'windowSemiSleeper', 'windowSeater', 'windowSingleUpper', 'cama', 'semiSleeper', 'backSeat', 'doubleSeat'];

    const bedSeatItems = ['sleeper', 'upperBerth', 'sidelowerBerth', 'windowLowerBerth', 'lowerBerth', 'doubblelowerBerth', 'doubbleupperBerth', 'singleupperBerth', 'windowUpperBerth',];


    if (singleSeatItems.includes(identifier)) {
        return (
            <SingleSeat
                seatNumber={number}
                isLadies={isLadies}
                isGents={isGents}
                isSelected={isSelected}
                indicated={indicated}
                isAvailable={isAvailable}
                onClick={isAvailable ? onClick : null}
                title={`Seat No: ${number || "N/A"} , Fare: ₹${price || 0}, GST: ₹${gst || 0}`}
            />
        );
    }

    if (bedSeatItems.includes(identifier)) {
        return (
            <Sleeper
                seatNumber={number}
                isLadies={isLadies}
                isGents={isGents}
                isLast={isLast}
                isSelected={isSelected}
                indicated={indicated}
                isAvailable={isAvailable}
                onClick={isAvailable ? onClick : null}
                title={`Seat No: ${number || "N/A"} , Fare: ₹${price || 0}, GST: ₹${gst || 0}`}
            />
        );
    }

    return (
        <div
            onClick={()=>console.log(props)}
            className={`w-6 h-6 bg-transparent`}
        >
        </div>
    );
};

export default SeatItem