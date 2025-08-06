import React, { useEffect, useState } from "react";
import { useBooking } from "../../context/BookingContext";
import { formatItems, getData } from "../../config/api/utilities";
import BusLayout from "./SeatLayouts";
import BookingSteps from "./BookingSteps";
import SeatLegends from "./SeatLegends";

const BookingPanel = ({ id, setAvailable }) => {
	const [loading, setLoading] = useState(true);
	const [schedule, setSchedule] = useState(null);
	const [availableSchedule, setAvailableSchedule] = useState(null);
	const { bookingDetails, setBookingDetails } = useBooking();

	const loadAvailability = async () => {
		if (!schedule || schedule.id !== id) {
			const sch = await getData(`availability/${id}`);
			if (sch.result) {
				const formattedItems = formatItems(sch.result);
				if (formattedItems.length) {
					setAvailableSchedule(formattedItems[0]);
				}
				console.log(formattedItems);
			}
		}
	};

	const loadSchedule = async () => {
		if (!schedule || schedule.id !== id) {
			const sch = await getData(`schedule/${id}`);
			if (sch.result) {
				setSchedule(sch.result);
				setBookingDetails({
					...bookingDetails,
					schedule: sch.result,
					selectedSeats: [],
				});
			}
		}
	};

	const loadData = async () => {
		setLoading(true);
		await Promise.all([loadAvailability(), loadSchedule()]);
		setLoading(false);
	};

	useEffect(() => {
		loadData();
	}, [id]);

	useEffect(() => {
		if (availableSchedule) {
			setAvailable(availableSchedule.available_seats)
		}
	}, [availableSchedule]);


	if (loading) {
		return (
			<div className="bg-gray-50 flex w-full p-4 justify-center items-center min-h-[200px]">
				<svg
					className="animate-spin h-10 w-10 text-gray-300"
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 24 24"
					fill="currentColor"
				>
					<circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
					<circle cx="12" cy="12" r="4" fill="currentColor" />
					<line x1="12" y1="2" x2="12" y2="6" stroke="currentColor" strokeWidth="2" />
					<line x1="12" y1="18" x2="12" y2="22" stroke="currentColor" strokeWidth="2" />
					<line x1="2" y1="12" x2="6" y2="12" stroke="currentColor" strokeWidth="2" />
					<line x1="18" y1="12" x2="22" y2="12" stroke="currentColor" strokeWidth="2" />
					<line x1="4.22" y1="4.22" x2="7.07" y2="7.07" stroke="currentColor" strokeWidth="2" />
					<line x1="16.93" y1="16.93" x2="19.78" y2="19.78" stroke="currentColor" strokeWidth="2" />
					<line x1="4.22" y1="19.78" x2="7.07" y2="16.93" stroke="currentColor" strokeWidth="2" />
					<line x1="16.93" y1="7.07" x2="19.78" y2="4.22" stroke="currentColor" strokeWidth="2" />
				</svg>
				<span className="ml-2 text-gray-400">Loading...</span>
			</div>
		);
	} else if (!schedule) {
		return (
			<div className="bg-gray-50 flex w-full p-4 justify-center items-center min-h-[200px]">
				<span className="text-gray-600">The bus left the station</span>
			</div>
		);
	}


	return (
		<div className="mt-4 p-4 border-t-2 border-t-gray-300 bg-gray-50">
			<div className="grid grid-cols-12 gap-4">
				{/* Left side: Seat Layout */}
				<div className="col-span-12 md:col-span-7 w-full flex-1 pr-4">
					<div className="flex gap-4">
						<div className="w-full">
							<p className="font-bold text-gray-700 mb-2"></p>
							<div className="pr-4 rounded-md">
								<div className="w-full mx-auto">
									<BusLayout loading={loading} schedule={schedule} avail={availableSchedule ? availableSchedule : null} />
								</div>
							</div>
						</div>
					</div>
				</div>

				{/* Right side */}
				<div className="col-span-12 md:col-span-5">
					{bookingDetails.selectedSeats.length > 0 ? (
						<BookingSteps />
					) : (
						<SeatLegends />
					)}
				</div>
			</div>
		</div>
	);
};

export default BookingPanel;

