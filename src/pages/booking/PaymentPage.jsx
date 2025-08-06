import React, { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import MasterLayout from '../../layouts/MasterLayout';
import { ArrowRightIcon, Calendar1Icon, CircleCheckIcon, Clock3, IdCardIcon, LoaderIcon, MapPinIcon, TrashIcon, UserIcon, XCircleIcon } from 'lucide-react';
import { postData } from '../../config/api/utilities';
import { useNavigate } from 'react-router-dom';
import { Button, TextInput, Divider, Skeleton } from '@mantine/core';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';

import dayjs from "dayjs";
import duration from "dayjs/plugin/duration";
import customParseFormat from "dayjs/plugin/customParseFormat";

dayjs.extend(duration);
dayjs.extend(customParseFormat);


const remainingTime = (expiry_time) => {
    if (!expiry_time) return { mins: 0, secs: 0 };
    const format = /am|pm/i.test(expiry_time) ? "DD/MM/YYYY hh:mm A" : "DD/MM/YYYY HH:mm";

    const expiry = dayjs(expiry_time, format);

    if (!expiry.isValid()) return { mins: 0, secs: 0 };
    const diffInSeconds = expiry.diff(dayjs(), "seconds");
    if (diffInSeconds <= 0) return { mins: 0, secs: 0 };
    return {
        mins: Math.floor(diffInSeconds / 60),
        secs: diffInSeconds % 60,
    };
};


const PaymentPage = () => {
    const { user, openLoginModal } = useAuth();
    const navigate = useNavigate();
    const [bookingStep, setBookingStep] = useState(1);
    const [details, setDetails] = useState(null);
    const [ticketDetails, setTicketDetails] = useState(null);
    const [loading, setLoading] = useState(false);
    const [couponText, setCouponText] = useState("");
    const [message, setMessage] = useState(null);
    const [countdown, setCountdown] = useState(0);
    const [selectedOffer, setSelectedOffer] = useState(null);

    const timerRef = useRef(null);

    const fareDetails = useMemo(() => {
        if (!ticketDetails?.seat_fare_details) return;
        const items = ticketDetails.seat_fare_details;

        const totals = items.reduce((acc, item) => {
            acc.fare += parseFloat(item.seat_detail.fare) || 0;
            acc.serviceTax += parseFloat(item.seat_detail.service_tax) || 0;
            acc.convenienceCharge += parseFloat(item.seat_detail.convenience_charge) || 0;
            return acc;
        }, {
            fare: 0,
            serviceTax: 0,
            convenienceCharge: 0
        });

        let discount = 0;
        if (selectedOffer) {
            discount = selectedOffer.value_type === "percent" ? totals.fare * (selectedOffer.value / 100) : selectedOffer.value;
        }
        discount = Math.round(discount);
        let payable = totals.fare + totals.serviceTax + totals.convenienceCharge - discount;
        return { ...totals, discount: discount, totalAmount: payable };
    }, [ticketDetails, selectedOffer]);

    useEffect(() => {
        if (!ticketDetails?.tentative_expiry_time) return;
        const duration = remainingTime(ticketDetails.tentative_expiry_time);
        const newCountdown = Math.max(duration.mins * 60 + duration.secs, 0);
        setCountdown(newCountdown);
        timerRef.current = setInterval(() => {
            setCountdown(prev => {
                if (prev <= 1) {
                    clearInterval(timerRef.current);
                    alert("Your session has expired. Please restart the booking process.");
                    navigate(-1);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timerRef.current);
    }, [ticketDetails, navigate]);


    // loads details
    useEffect(() => {
        let retryCount = 0;
        const fetchBookingInfo = () => {
            const localData = localStorage.getItem("bookingInfo");
            if (localData) {
                try {
                    setDetails(JSON.parse(localData));
                    setBookingStep(2);
                } catch (error) {
                    console.error("Error parsing bookingInfo:", error);
                }
            } else if (retryCount < 3) {
                retryCount++;
                setTimeout(fetchBookingInfo, 2000);
            } else {
                setBookingStep(0);
            }
        };
        fetchBookingInfo();
    }, []);

    useEffect(() => {
        if (!details) return;
        setTicketDetails(details.parsed?.result?.ticket_details);
    }, [details]);

    const applyCoupon = useCallback(async () => {
        if (!user) return openLoginModal();
        if (!couponText) {
            return setMessage({ field: "coupon", type: "error", text: "Please enter code to apply!" });
        }

        setLoading(true);
        const resp = await postData("user/offer/verify", { code: couponText }, true);

        if (resp?.offer) {
            setSelectedOffer({ ...resp.offer, applied: true });
            setMessage({ field: "coupon", type: "success", text: `Code ${resp.offer?.code} applied successfully.` });
            setBookingStep(3);
        } else {
            setSelectedOffer(null);
            setBookingStep(2);
            setMessage({ field: "coupon", type: "error", text: resp.message });
        }
        setLoading(false);
    }, [user, couponText, openLoginModal]);

    useEffect(() => {
        if (!message) return;
        const timer = setTimeout(() => setMessage(null), 2500);
        return () => clearTimeout(timer);
    }, [message]);


    const formatTime = seconds => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
    };

    const handlePayNow = async () => {
        setBookingStep(4);
        let payingAmount = Math.round(fareDetails.totalAmount)

        try {
            let user = {
                name: details.contact_detail.emergency_name,
                email: details.contact_detail.email,
                phone: details.contact_detail.mobile_number,
            };
            let coupon = '';
            if (selectedOffer && selectedOffer.applied) {
                coupon = selectedOffer.code || '';
            }

            const response = await postData("payment/order", {
                amount: payingAmount,
                reference: details.id,
                coupon: coupon,
                o_pnr: ticketDetails.operator_pnr,
                pnr: ticketDetails.pnr_number,
                response_str: JSON.stringify(ticketDetails)
            });

            if (response?.order?.id) {
                setBookingStep(5);
                const options = {
                    key: "rzp_test_yASHQWBDglkCH1", // Replace with live key in production
                    amount: response.order.amount, // Amount in paise
                    currency: response.order.currency,
                    name: "Bus Ticketing App",
                    description: "Ticket Purchase",
                    order_id: response.order.id,
                    handler: function (res) {
                        verifyPayment(res);
                    },
                    prefill: {
                        name: user.name,
                        email: user.email,
                        contact: user.phone,
                    },
                    theme: {
                        color: "#528FF0",
                    },
                    modal: {
                        ondismiss: function () {
                            console.log("Payment dismissed by user");
                            setBookingStep(3);
                        }
                    }
                };
                if (window.Razorpay) {
                    const rzp = new window.Razorpay(options);
                    rzp.on("payment.failed", function (res) {
                        console.error("Payment failed:", res);
                        setBookingStep(3);
                    });
                    rzp.open();
                } else {
                    console.error("Razorpay SDK not loaded.");
                    setBookingStep(3);
                }
            } else {
                console.error("Order creation failed:", response);
                setBookingStep(3);
            }
        } catch (error) {
            console.error("Error during payment initiation:", error);
            setBookingStep(3);
        }
    };

    const verifyPayment = async (res) => {
        try {
            const verifyResponse = await postData("payment/verify", {
                razorpay_payment_id: res.razorpay_payment_id,
                razorpay_order_id: res.razorpay_order_id,
                razorpay_signature: res.razorpay_signature,
            });
            if (!verifyResponse || typeof verifyResponse !== 'object') {
                setBookingStep(3);
                throw new Error("Invalid response from payment verification API");
            }
            if (verifyResponse.booking) {
                setBookingStep(7);
                try {
                    localStorage.removeItem('bookingInfo');
                } catch (error) {
                    console.error("Error removing bookingInfo from localStorage:", error);
                }

                try {
                    let data = {
                        message: verifyResponse.message,
                        booking_id: verifyResponse.booking.id,
                        reference: verifyResponse.booking.reference,
                        payment_details: verifyResponse.payment,
                        details: verifyResponse.details
                    };

                    localStorage.setItem('confirmedBooking', JSON.stringify(data));
                } catch (error) {
                    console.error("Error storing confirmedBooking in localStorage:", error);
                }
            } else {
                setBookingStep(3);
                console.log("Failed Payment verification response:", verifyResponse);
            }
        } catch (error) {
            setBookingStep(3);
            console.error("Error verifying payment:", error);
        }
    };

    useEffect(() => {
        if (bookingStep == 7) {
            navigate('/booking/confirm');
        }
    }, [bookingStep]);

    if (!fareDetails) {
        if (bookingStep === 0) {
            navigate(-1);
            return (
                <MasterLayout>
                    <div className="h-2 w-full bg-gradient-to-r from-red-500 via-green-500 to-blue-500 bg-[length:200%_200%] animate-gradientMove" />
                    <div className="">Something Went wrong!</div>
                </MasterLayout>
            );
        }
    }

    return (
        <MasterLayout>
            <div className="w-full min-h-[80vh]">
                <div className="min-h-16 flex items-center bg-red-800 text-orange-300">
                    <div className="w-full flex items-center justify-around">
                        <div className="flex gap-1 font-semibold">
                            <span>
                                {details?.stages ? details.stages[details.pickupPoint] : <Skeleton className='red-skeleton' height={25} width={100} />}
                            </span>
                            <ArrowRightIcon />
                            <span>
                                {details?.stages ? details.stages[details.dropOffPoint] : <Skeleton className='red-skeleton' height={25} width={100} />}
                            </span>
                        </div>
                        <div className="flex gap-1 font-semibold">
                            {countdown ?
                                <>
                                    <span>Please pay within</span>:
                                    <Clock3 />
                                    <span>{formatTime(countdown)} minutes</span>
                                </>
                                : null}
                        </div>
                    </div>
                </div>

                {(loading && bookingStep < 2) ? (
                    <div className="h-2 w-full bg-gradient-to-r from-red-500 via-green-500 to-blue-500 bg-[length:200%_200%] animate-gradientMove" />
                ) : null}
                <div className="relative min-h-[80vh]">
                    {(bookingStep >= 4 || bookingStep < 2) ? (
                        <div className='absolute left-0 right-0 top-0 bottom-0 bg-black/15'>
                            <div className="text-white w-full h-full flex justify-center items-center flex-col gap-4">
                                {bookingStep === 3 && (
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ duration: 0.5 }}
                                    >
                                        <XCircleIcon className="text-red-500 text-6xl" />
                                        <p>Payment Failed</p>
                                    </motion.div>
                                )}
                                {bookingStep === 4 && (
                                    <div className="">
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                        >
                                            <div className="w-20 h-20 border-4 border-blue-500 rounded-full border-t-transparent animate-spin" />
                                        </motion.div>
                                    </div>
                                )}
                                {bookingStep === 5 && (
                                    <motion.div
                                        animate={{ scale: [1, 1.1, 1] }}
                                        transition={{ duration: 1, repeat: Infinity }}
                                    >
                                        <div className="w-20 h-20 border-4 border-blue-500 rounded-full border-t-transparent animate-spin" />
                                    </motion.div>
                                )}
                                {bookingStep === 7 && (
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ duration: 0.5 }}
                                    >
                                        <CircleCheckIcon className="text-green-500 text-6xl" />
                                        <p>Payment Completed</p>
                                    </motion.div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="content p-4 grid grid-cols-5 gap-3">
                            <div className="col-span-3">
                                {/* coupon code */}
                                <div className="my-2  flex justify-center">
                                    <div className="max-w-[700px] min-w-[500px] border-dashed border-2 border-gray-400 rounded-lg py-1 pl-2 pr-1 ">
                                        <label className="text-base font-semibold block mb-2">
                                            Do you have a promo code?
                                        </label>
                                        <div className="flex items-center justify-between">
                                            <TextInput
                                                onChange={e => setCouponText(e.target.value)}
                                                placeholder="Enter your promo code here"
                                                className="flex-1 border-none focus:ring-0 outline-none text-sm placeholder-gray-500"
                                            />
                                            {(selectedOffer && (selectedOffer.code?.toLowerCase() === couponText.toLowerCase())) ?
                                                <Button
                                                    className="ml-4"
                                                    color="gray"
                                                    disabled
                                                >
                                                    Applied
                                                </Button>
                                                :
                                                user ?
                                                    <Button
                                                        className="ml-4"
                                                        color="red"
                                                        onClick={applyCoupon}
                                                        disabled={(details && !loading) ? false : true}
                                                    >
                                                        Apply
                                                    </Button>
                                                    :
                                                    <Button
                                                        className="ml-4"
                                                        color="red"
                                                        onClick={openLoginModal}
                                                        disabled={details ? false : true}
                                                    >
                                                        Login to apply
                                                    </Button>
                                            }
                                        </div>
                                        {(message && message.field == 'coupon') ?
                                            <div className={`text-center p-1/2 my-2 bg-${message.type == 'error' ? 'red' : message.type == 'success' ? 'green' : 'gray'}-200 text-${message.type == 'error' ? 'red' : message.type == 'success' ? 'green' : 'gray'}-900`}>
                                                <span className='text-xs py-0 my-0'>{message.text}</span>
                                            </div>
                                            : null}
                                    </div>
                                </div>

                                <div className="w-full m-4 ">
                                    <div className="flex flex-col justify-center items-center gap-4">
                                        <img className='h-[300px]' src="/assets/images/paynow-img.png" alt="PayNow" />
                                        <Button
                                            color="red"
                                            onClick={handlePayNow}
                                            disabled={(bookingStep >= 2 && bookingStep < 4) ? false : true}
                                        >
                                            Pay Now
                                        </Button>
                                    </div>
                                </div>
                            </div>
                            <div className="col-span-2">
                                <div className="shadow-md p-4">
                                    {/* Booking details */}
                                    <div className="flex flex-col gap-1">
                                        {details ?
                                            <h3 className="text-2xl text-orange-600 font-semibold">{details.schedule.travels_name}</h3>
                                            :
                                            <Skeleton height={20} width={400} />
                                        }

                                        {details ?
                                            <span className='text-slate-700'>{details.schedule.bus_type}</span>
                                            :
                                            <Skeleton height={10} width={250} />
                                        }
                                    </div>
                                    <Divider my="sm" />

                                    <div className="flex gap-2">
                                        <Calendar1Icon className='text-orange-600' />
                                        <div className="flex-1 flex justify-between gap-2">
                                            <div className="">
                                                <h2>Deparature</h2>
                                                {details ?
                                                    <div className='flex gap-2'>
                                                        <span>{details.schedule.travel_date}</span>
                                                        <span className='font-semibold'>{details.schedule.dep_time}</span>
                                                    </div>
                                                    :
                                                    <div className='flex gap-2'>
                                                        <Skeleton height={10} width={100} />
                                                        <Skeleton height={10} width={80} />
                                                    </div>
                                                }
                                            </div>
                                            <div className="">
                                                <h3>Seats</h3>
                                                <div>
                                                    {details ? details.selectedSeats.map((st, i) => (
                                                        <span className="mr-2 px-2 text-teal-900 font-bold border-2 border-dashed" key={i}>
                                                            {st.number}
                                                            {i + 1 < details.selectedSeats.length && ","}
                                                        </span>
                                                    )) : (
                                                        <span className="m-2 p-2 text-teal-900 font-bold border-2 flex gap-2 border-dashed">
                                                            <Skeleton height={20} width={30} />
                                                            <Skeleton height={20} width={30} />
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>


                                    <Divider my="sm" />

                                    <div className="flex gap-2">
                                        <MapPinIcon className='text-orange-600' />
                                        <div className="flex-1 flex justify-between">
                                            <div className="">
                                                <h3>Boarding Point</h3>
                                                {details ?
                                                    <span className="font-semibold">{details.stages[details.pickupPoint]}</span>
                                                    :
                                                    <Skeleton height={10} width={150} />
                                                }
                                            </div>
                                            <div className="">
                                                <h3>Dropping Point</h3>
                                                {details ?
                                                    <span className="font-semibold">{details.stages[details.dropOffPoint]}</span>
                                                    :
                                                    <Skeleton height={10} width={150} />
                                                }
                                            </div>
                                        </div>
                                    </div>

                                    <div className="my-2"></div>
                                    <div className="flex gap-2">
                                        <UserIcon className='text-orange-600' />
                                        <div className="flex-1">
                                            {details ? details.seat_detail.map((passenger, i) => (
                                                <div key={i} className="">
                                                    <h3>{passenger.name} ({passenger.age + ',' + passenger.sex})</h3>
                                                </div>
                                            )) : (
                                                <div className="my-2">
                                                    <Skeleton height={10} width={150} />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <Divider my="sm" />
                                    <div className="flex gap-2">
                                        <IdCardIcon className='text-orange-600' />
                                        <div className="flex-1">
                                            <p className="text-xs mb-2">Your ticket will be sent to</p>
                                            {details ?
                                                <h3 className="font-semibold">{details.contact_detail.email}</h3>
                                                :
                                                <p className='py-1'><Skeleton height={10} width={150} /></p>
                                            }

                                            {details ?
                                                <h3 className="font-semibold">{details.contact_detail.mobile_number}</h3>
                                                :
                                                <p className='py-1'><Skeleton height={10} width={150} /></p>
                                            }
                                        </div>
                                    </div>
                                    <Divider my="sm" />
                                    {(details && fareDetails) ? (
                                        <>
                                            <div className="w-full flex flex-col items-end">
                                                {selectedOffer ? (
                                                    <div className='w-full flex justify-center gap-2 py-2 mb-4'>
                                                        <div className="text-xs flex items-center text-gray-600">
                                                            <p>Code <span className='font-semibold'>{selectedOffer.code}</span> has been applied successfully.</p>
                                                            <div className="flex text-red-800 font-semibold cursor-pointer px-2 gap-1 items-center" onClick={() => setSelectedOffer(null)}>
                                                                <TrashIcon className='w-4' />
                                                                <span className="underline">
                                                                    Remove Coupon
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ) : null}
                                                <div className="w-3/5">
                                                    <div className="flex justify-between py-1">
                                                        <span className="text-gray-600">Base Fare:</span>
                                                        <span className="font-medium">₹{Math.round(fareDetails.fare).toFixed(2)}</span>
                                                    </div>
                                                    {fareDetails.convenienceCharge > 0 ?
                                                        <div className="flex justify-between py-1">
                                                            <span className="text-gray-600">Convenience Charge:</span>
                                                            <span className="font-medium">₹{Math.round(fareDetails.convenienceCharge).toFixed(2)}</span>
                                                        </div>
                                                        : null}

                                                    {fareDetails.discount > 0 ?
                                                        <div className="flex justify-between py-1">
                                                            <span className="text-gray-600">Discount:</span>
                                                            <span className="font-medium text-green-600">-₹{fareDetails.discount.toFixed(2)}</span>
                                                        </div>
                                                        : null}
                                                    {fareDetails.discount || fareDetails.convenienceCharge ? <hr /> : null}
                                                    <div className="flex justify-between py-1">
                                                        <span className="text-gray-600">GST:</span>
                                                        <span className="font-medium">₹{Math.round(fareDetails.serviceTax).toFixed(2)}</span>
                                                    </div>
                                                    <div className="flex justify-between py-2 mt-2 border-t border-gray-200">
                                                        <span className="font-semibold">Total Payable:</span>
                                                        <span className="font-semibold">₹{Math.round(fareDetails.totalAmount).toFixed(2)}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </>
                                    ) : (
                                        <Skeleton height={10} width={200} />
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </MasterLayout>
    );
};

export default PaymentPage;

