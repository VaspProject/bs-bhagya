import { ActionIcon, Button, Card, Collapse, Divider, Modal, Tooltip, Checkbox, Loader } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { EllipsisVerticalIcon, PrinterIcon } from 'lucide-react';
import React, { useEffect, useState } from 'react'

import dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom';
import { getData } from '../../../config/api/utilities';

const customDestructuredDate = (date) => {
    const parsedDate = dayjs(date);

    return {
        day: parsedDate.format('DD'),
        month: parsedDate.format('MMMM YYYY'),
        dayString: parsedDate.format('dddd')
    };
};

const BookingCard = (props) => {
    const { booking, payment } = props;
    const [opened, { toggle }] = useDisclosure(false);
    const [cancellationInfo, setCancellationInfo] = useState(null);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();


    const handleOpen = async () => {
        if (!opened) {
            setLoading(true);
            let response = await getData(`can_cancel/${booking.ticket_number}`);
            let parsed = JSON.parse(response);
            if (parsed.result) {
                setCancellationInfo(parsed?.result?.is_ticket_cancellable);
            } else {
                setCancellationInfo({ message: parsed?.response.message });
            }
            setLoading(false);
        }
        toggle();
    }
    useEffect(() => {
        console.log(cancellationInfo);
    }, [cancellationInfo])


    return (
        <div>
            <Card withBorder shadow="sm" radius="md">
                <div onClick={handleOpen} className="flex justify-between gap-2 mt-2 cursor-pointer">
                    <div className="flex-1 flex justify-between">
                        <div className="flex flex-col text-center">
                            <span className="text-4xl text-red-500">
                                {customDestructuredDate(booking.travel_date).day}
                            </span>
                            <span>{customDestructuredDate(booking.travel_date).month}</span>
                            <span className="font-semibold">
                                {customDestructuredDate(booking.travel_date).dayString}
                            </span>
                        </div>

                        <div className="flex flex-col text-center">
                            <span className="font-semibold">
                                {booking.origin} - {booking.destination}
                            </span>
                            <span>{booking.travels}</span>
                        </div>

                        <div className="flex flex-col text-center">
                            <span className="font-semibold">Boarding</span>
                            <span className="text-sm">{booking.boarding_point_details?.name}</span>
                            <span className="text-sm">{booking.boarding_point_details?.dep_time}</span>
                        </div>

                        <div className="flex flex-col text-right">
                            <span className="font-semibold">{booking.ticket_status}</span>
                            <span className="text-sm">Ticket: {booking.ticket_number}</span>
                        </div>
                    </div>

                    <div>
                        <ActionIcon variant="subtle" color="gray">
                            <EllipsisVerticalIcon size={16} />
                        </ActionIcon>
                    </div>
                </div>
                {loading ? <div className="h-1 w-full rounded-lg bg-gradient-to-r from-red-500 via-green-500 to-blue-500 bg-[length:200%_200%] animate-gradientMove" /> : null}
                <Collapse in={opened}>
                    <Divider />
                    <div className="w-full flex flex-col px-4 gap-2">
                        <h2 className="text-center">Travels</h2>
                        <div className="w-full flex justify-between">
                            <div className="flex flex-col text-start">
                                <span className="font-semibold">{booking.travels}</span>
                                <span>{booking.bus_type}</span>
                            </div>
                            <div className="flex flex-col text-end">
                                <span className="font-semibold">{booking.dep_time}</span>
                                <span>Departure Time</span>
                            </div>
                        </div>

                        <Divider />
                        <h2 className="text-center">Passengers</h2>
                        <div className="w-full flex flex-col">
                            {booking.passenger_details.map((passenger, index) => (
                                <div key={index} className="flex w-full justify-between">
                                    <div className="flex-1 flex flex-col text-start">
                                        <span className="font-semibold">{passenger.name}</span>
                                        <span>
                                            {passenger.age} ({passenger.gender ? passenger.gender : "M"})
                                        </span>
                                    </div>
                                    <div className="flex-1 flex flex-col text-center">
                                        <span className="font-semibold">Seat</span>
                                        <span>{passenger.seat_no}</span>
                                    </div>
                                    <div className="flex-1 flex flex-col text-end">
                                        <span className="font-semibold">Addons</span>
                                        <span>-</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <Divider />
                        <h2 className="text-center">Payment Details</h2>
                        <div className="w-full flex justify-between">
                            <div className="flex flex-col text-start">
                                <span className="font-semibold">Payment mode</span>
                                <span className='uppercase'>{payment?.method}</span>
                                {/* <span className='uppercase'>{booking.payment_mode}</span> */}
                            </div>
                            <div className="flex flex-col text-end">
                                <span className="font-semibold">Total Amount</span>
                                <span>INR {booking.total_fare}</span>
                            </div>
                        </div>

                        <Divider />
                        <div className="flex justify-end gap-2 mt-2">
                            <Button
                                onClick={toggle}
                                size="xs"
                                color="gray"
                            >
                                Close
                            </Button>
                            {cancellationInfo &&
                                <CancelBooking booking={booking} cancellationInfo={cancellationInfo} />
                            }

                            <Button
                                onClick={() => navigate(`/ticket/${booking.ticket_number}`)}
                                size="xs"
                                color="orange"
                                leftSection={<PrinterIcon size={14} />}
                            >
                                Print Ticket
                            </Button>
                        </div>
                    </div>
                </Collapse>
            </Card>
        </div>
    )
}

export default BookingCard



const CancelBooking = ({ booking, cancellationInfo }) => {
    const [opened, { open, close }] = useDisclosure(false);
    const [cancellation, setCancellation] = useState(cancellationInfo);
    const [selectedSeats, setSelectedSeats] = useState(booking?.seat_numbers.split(",")); // Initialize with all seats
    const [loading, setLoading] = useState(false);
    const [cancelling, setCancelling] = useState(false);

    const passengers = booking?.passenger_details || [];

    // Toggle seat selection
    const toggleSeatSelection = (seat) => {
        setSelectedSeats((prevSeats) =>
            prevSeats.includes(seat)
                ? prevSeats.filter((s) => s !== seat)
                : [...prevSeats, seat]
        );
    };

    // Update Cancellation Info based on selected seats
    const updateCancellation = async () => {
        if (selectedSeats.length === booking?.seat_numbers.split(",").length) {
            setCancellation(cancellationInfo); // If all seats are selected, use initial cancellation info
            return;
        }

        setLoading(true);
        try {
            let response = await getData(`can_cancel/${booking.ticket_number}?seat_numbers=${selectedSeats.join(",")}`);
            let parsed = JSON.parse(response);

            if (parsed.result) {
                setCancellation(parsed?.result?.is_ticket_cancellable);
            } else {
                setCancellation({ message: parsed?.response?.message });
            }
        } catch (error) {
            console.error("Error fetching cancellation info:", error);
        } finally {
            setLoading(false);
        }
    };

    const confirmCancellation = async () => {
        setCancelling(true);
        try {
            let response = await getData(`cancel_booking/${booking.ticket_number}?seat_numbers=${selectedSeats.join(",")}`);
            let parsed = JSON.parse(response);

            if (parsed.result) {
                console.log("Success");
                console.log(parsed.result);
            } else {
                console.log("Failed");
                console.log(parsed.response);
            }
        } catch (error) {
            console.error("Error cancelling booking:", error);
        } finally {
            setCancelling(false);
        }
    }


    if (!cancellation) return null;
    
    return (
        <>
            <Tooltip
                withArrow
                arrowSize={8}
                label={
                    cancellation?.message
                        ? "You cannot cancel this ticket!"
                        : `Cancellation charge: ₹${cancellation?.cancellation_charges}`
                }
            >
                <Button
                    size="xs"
                    color="red"
                    disabled={!cancellation?.is_cancellable}
                    onClick={open}
                >
                    Cancel Booking
                </Button>
            </Tooltip>

            <Modal opened={opened} onClose={close} withCloseButton={false} size="70%">
                <div className="p-5">
                    <h2 className="text-lg font-semibold">Cancel Booking</h2>

                    {cancellation?.message ? (
                        <p className="text-red-600">{cancellation.message}</p>
                    ) : (
                        <>
                            {/* Booking & Cancellation Details */}
                            <div className="mt-4 grid grid-cols-2 gap-4">
                                {/* Booking Details */}
                                <div>
                                    <h3 className="font-thin text-2xl text-slate-400">Booking Details</h3>
                                    <p><strong>Ticket No:</strong> {booking?.ticket_number}</p>
                                    <p><strong>Route:</strong> {booking?.origin} → {booking?.destination}</p>
                                    <p><strong>Travel Date:</strong> {dayjs(booking?.travel_date).format('DD/MM/YYYY')}</p>
                                    <p><strong>Boarding:</strong> {booking?.boarding_point_details?.name} ({booking?.boarding_point_details?.dep_time})</p>
                                    <p><strong>Dropping:</strong> {booking?.drop_off_details?.name} ({booking?.drop_off_details?.arrival_time})</p>
                                </div>

                                {/* Cancellation & Refund Info */}
                                <div>
                                    <h3 className="font-thin text-2xl text-slate-400">Cancellation Details</h3>
                                    <p><strong>Cancellation Charge:</strong> ₹ {cancellation?.cancellation_charges.toFixed(2)}</p>
                                    <p><strong>Refund Amount:</strong> ₹ {cancellation?.refund_amount.toFixed(2)}</p>
                                    <p><strong>Refund Time:</strong> 5-7 business days</p>
                                    <p className="text-gray-500 text-sm">Refund will be processed to your original payment method.</p>
                                </div>
                            </div>

                            {/* Seat Selection UI with Passenger Info */}
                            {passengers.length > 1 && (
                                <div className="mt-5 p-4 border rounded-md">
                                    <h3 className="font-semibold mb-2">Select Seats to Cancel</h3>
                                    <table className="w-full border-collapse">
                                        <thead>
                                            <tr className="bg-gray-200">
                                                <th className="border-2 border-gray-300 p-2">Sl.</th>
                                                <th className="border-2 border-gray-300 p-2">Name</th>
                                                <th className="border-2 border-gray-300 p-2">Age</th>
                                                <th className="border-2 border-gray-300 p-2">Seat Number</th>
                                                <th className="border-2 border-gray-300 p-2">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {passengers.map((passenger, index) => (
                                                <tr key={index} className="border-b-2 border-gray-300">
                                                    <td className="p-2">{index + 1}</td>
                                                    <td className="p-2">{passenger.title} {passenger.name}</td>
                                                    <td className="p-2">{passenger.age} years</td>
                                                    <td className="p-2">{passenger.seat_no}</td>
                                                    <td className="p-2">
                                                        <Checkbox
                                                            checked={selectedSeats.includes(passenger.seat_no)}
                                                            onChange={() => toggleSeatSelection(passenger.seat_no)}
                                                        />
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>

                                    {selectedSeats.length > 0 && (
                                        <Button
                                            className="mt-3"
                                            size="sm"
                                            onClick={updateCancellation}
                                            disabled={loading}
                                        >
                                            {loading ? <Loader size="xs" color="white" /> : "Update Cancellation Info"}
                                        </Button>
                                    )}
                                </div>
                            )}
                        </>
                    )}

                    {/* Action Buttons */}
                    <div className="mt-6 flex justify-end gap-4">
                        <Button onClick={close} variant="outline">Keep Booking</Button>
                        {(!cancellation?.message && selectedSeats.length > 0) && (
                            <Button color="red" onClick={confirmCancellation}>
                                Confirm Cancellation
                            </Button>
                        )}
                    </div>
                </div>
            </Modal>
        </>
    );
};
