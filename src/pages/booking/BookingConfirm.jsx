import React, { useEffect, useState } from 'react'
import MasterLayout from '../../layouts/MasterLayout'
import { Divider } from "@mantine/core";
import KeyboardDoubleArrowUpIcon from "@mui/icons-material/KeyboardDoubleArrowUp";
import { ArrowRightIcon, PhoneIcon, PinIcon } from "lucide-react";
import PrintReceipt from '../../components/booking/print/PrintReceipt';

const BookingConfirm = () => {

	const [payDetails, setPayDetails] = useState(null);
	const [details, setDetails] = useState(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);

	useEffect(() => {
		setLoading(true);
		let retryCount = 0;
		const fetchBookingInfo = () => {
			const localData = localStorage.getItem("confirmedBooking");
			if (localData) {
				let pdata = JSON.parse(localData);
				try {
					setPayDetails({ ...pdata.payment_details, booking_ref: pdata.reference });
					setDetails(pdata.details.result);
					setError(null);
				} catch (error) {
					console.error("Error parsing bookingInfo:", error);
					setError({
						heading: 'Technical Issue',
						description: 'There might be a technical glitch at this moment, Please wait a moment !',
						code: 500
					});
				}
				setLoading(false);
			} else if (retryCount < 3) {
				retryCount++;
				setTimeout(fetchBookingInfo, 2000);
			} else {
				setLoading(false);
				setError({
					heading: 'No Information',
					description: 'Unable to load booking information',
					code: 404
				});
			}
		};
		fetchBookingInfo();
	}, []);

	return (
		<MasterLayout>
			<div className="min-h-[80vh]">
				{loading ? (

					<div className="">
						<div className="flex flex-col min-h-[500px] justify-center items-center space-y-4">
							<span className="text-9xl font-bold bg-gradient-to-r from-red-500/30 via-green-500/30 to-blue-500/30 bg-clip-text text-transparent animate-pulse">
								LOADING...
							</span>
						</div>
					</div>
				) : error ? (
					<div className="w-full flex flex-col min-h-[500px] justify-center items-center">
						<span className="text-9xl text-gray-200/50 font-bold">{error.code}</span>
						<h2 className="text-3xl font-thin">{error.heading}</h2>
						<p className="my-2">{error.description}</p>
					</div>
				) : !details ? (
					<div className="w-full flex flex-col min-h-[500px] justify-center items-center">
						<span className="text-9xl text-gray-200/50 font-bold">{'Page Broken'}</span>
					</div>
				) : (
					<div className="w-full flex flex-col">
						<div className="w-full flex items-center justify-between bg-red-800 text-orange-300 px-14 py-5">
							<div className="flex gap-1 font-semibold">
								<span>{details.ticket_details.origin}</span>
								<ArrowRightIcon />
								<span>{details.ticket_details.destination}</span>
							</div>

							<div className="text-sm font-semibold">
								Ticket No: <span className="font-bold text-orange-100">{details.ticket_details.ticket_number}</span>
							</div>
						</div>

						<div className="w-auto flex bg-white">
							<div className="w-4/6 flex flex-col px-2">
								<div className="flex items-center justify-center flex-col py-10">
									<img src="/assets/images/img/booking3.png" className="w-[500px] " alt="" />
									<div className="py-0 px-6">
										<h1 className="text-4xl font-bold px-2 text-red-500 pt-3">
											YOUR BOOKING IS CONFIRMED !
										</h1>
										<div className="flex justify-center px-4 mt-4">
											<p className="text-md text-black ">
												Booking Transaction Number<span className="font-semibold px-2">{payDetails.booking_ref}</span>
												<PrintReceipt payment={payDetails}/>
											</p>
										</div>
									</div>
								</div>
							</div>

							<div className="w-2/6 shadow-md  pb-6">
								<div className="flex flex-col items-center justify-start">
									<div className="w-full max-w-md bg-red-800 text-white shadow-lg rounded-t-xl mt-10 p-6 flex">
										<div className="relative flex flex-col items-center mr-4">
											<div className="relative flex flex-col items-center">
												<PhoneIcon className="text-black font-bold mt-3 bg-white rounded-full p-1" />
											</div>

											<div className="w-[2px] bg-white flex-1"></div>

											<div className="relative flex flex-col items-center">
												<PhoneIcon
													className="text-black font-bold mb-5 rotate-90 bg-white rounded-full p-1"
												/>
											</div>
										</div>

										<div className="flex-1">
											<div className="flex justify-between items-center mb-10">
												<div>
													<h4 className="text-md font-semibold text-white">
														{details.ticket_details.origin}
													</h4>
													<p className="text-[12px] text-white-400">
														{details.ticket_details.boarding_point_details.name}
													</p>
												</div>
												<div className="text-right">
													<h4 className="text-md font-semibold text-white">
														{details.ticket_details.dep_time}
													</h4>
													<p className="text-[12px] text-white-400">
														{details.ticket_details.travel_date}
													</p>
												</div>
											</div>

											<Divider
												my="md"
												color="white"
												label={
													<span className="flex items-center gap-1 text-white">
														<PinIcon className="w-4" /> Your Trip
													</span>
												}
												labelPosition="center"
											/>

											<div className="flex justify-between items-center mt-10">
												<div>
													<h4 className="text-md font-semibold text-white">
														{details.ticket_details.destination}
													</h4>
													<p className="text-[12px] text-white-400">
														ISBT {details.ticket_details.destination}
													</p>
												</div>
												<div className="text-right">
													<h4 className="text-md font-semibold text-white">
														06:30 AM
													</h4>
													<p className="text-[12px] text-white-400">Wed, 16 Jan</p>
												</div>
											</div>
										</div>
									</div>
									<div
										className="relative w-full max-w-md bg-blue-100 text-black shadow-lg rounded-b-xl p-6 flex flex-col 
			before:content-[''] before:absolute before:-left-3 before:top-[60%] before:w-6 before:h-6 
			before:bg-white before:rounded-full before:-translate-y-1/2
			after:content-[''] after:absolute after:-right-3 after:top-[60%] after:w-6 after:h-6 
			after:bg-white after:rounded-full after:-translate-y-1/2"
									>
										<h4 className="text-lg font-bold">
											{details.ticket_details.travels}
										</h4>

										<div className="flex justify-between items-start mt-3">
											<div className="">
												<p className="text-xs uppercase">
													{
														details.ticket_details.passenger_details[0].title + ' ' +
														details.ticket_details.passenger_details[0].name
													}
												</p>
												<p className="text-xs text-gray-400">
													{details.ticket_details.passenger_details[0].gender == 'f' ? 'Female' : 'Male'},
													{details.ticket_details.passenger_details[0].age + ' years'}
												</p>

											</div>
											<p className="text-xs">
												Seat No :
												<span className="font-bold">
													{" "}
													{details.ticket_details.seat_numbers}
												</span>
											</p>
										</div>
										{details.ticket_details?.passenger_details?.length > 1 ? (
											<a href={`/ticket/${details.ticket_details.ticket_number}`} className="underline text-blue-700 font-semibold text-xs pt-4 cursor-pointer">
												+ {details.ticket_details?.passenger_details?.length - 1} more passenger{details.ticket_details?.passenger_details?.length > 2 ? 's' : ''}
											</a>
										) : null}

										<div className="flex flex-col items-center mt-16">
											<a
												href={`/ticket/${details.ticket_details.ticket_number}`}
												className="text-blue-700 hover:text-blue-900 font-bold text-sm"
											>
												View Ticket Details
											</a>

											<KeyboardDoubleArrowUpIcon className="text-blue-700 mt-2 animate-bounce" />
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				)}


			</div>
		</MasterLayout>
	)
}

export default BookingConfirm
