import { Modal } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import dayjs from 'dayjs';
import React, { useEffect, useState, useRef } from 'react';
import toWords from "number-to-words";
import { getData } from '../../../config/api/utilities';

const formatDate = (timestamp) => {
    if (typeof timestamp === "number" && String(timestamp).length < 13) {
        timestamp *= 10 ** (13 - String(timestamp).length);
    }
    return dayjs(timestamp).format("DD/MM/YYYY");
};

const numberToWords = (num) => {
    let words = toWords.toWords(num);
    return words + ' rupees only';
};

const PrintReceipt = ({ payment }) => {
    const [paymentInfo, setPaymentInfo] = useState(null);
    const [opened, { open, close }] = useDisclosure();
    const printRef = useRef();

    useEffect(() => {
        const loadInfo = async () => {
            const response = await getData(`/payment/details/${payment.booking_ref}`);
            if (response.booking) {
                setPaymentInfo(response);
            }
        };
        if (payment.booking_ref) {
            loadInfo();
        }
    }, [payment.booking_ref]);

    const handlePrint = () => {
        if (printRef.current) {
            const printWindow = window.open('', '_blank');
            printWindow.document.write('<html><head><title>Print Receipt</title>');
            printWindow.document.write('</head><body>');
            printWindow.document.write(printRef.current.innerHTML);
            printWindow.document.write('</body></html>');
            printWindow.document.close();
            printWindow.print();
        }
    };

    if (!paymentInfo) {
        return null;
    }

    return (
        <>
            <button onClick={open} className='text-blue-700 hover:text-blue-900'>Print Receipt</button>
            <Modal opened={opened} onClose={close} size='60vw' withCloseButton={false}>
                <div ref={printRef} className="w-full max-w-3xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden border">
                    <div className="flex justify-between items-center p-4 border-b bg-gray-100">
                        <img src="/assets/images/logo.png" alt="logo" className="w-20 md:w-24 h-auto" />
                        <div className="text-right">
                            <h2 className="text-xl md:text-2xl font-bold text-gray-800">Payment Receipt</h2>
                            <span className="text-gray-600 text-sm">(Recipient Copy)</span>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row justify-between p-4 gap-4">
                        <div>
                            <p className="text-gray-700 font-medium">From:</p>
                            <h2 className="text-lg font-semibold">Carebus</h2>
                            <p className="text-sm text-gray-600">Address:</p>
                            <p className="text-sm text-gray-600">GSTIN:</p>
                        </div>
                        <div className="text-right">
                            <p className="text-gray-700 font-medium">To:</p>
                            <h2 className="text-lg font-semibold">{paymentInfo.booking?.contact_person}</h2>
                            <p className="text-sm text-gray-600">{paymentInfo.booking?.email}</p>
                            <p className="text-sm text-gray-600">{paymentInfo.booking?.phone}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 px-4 py-2 border-t bg-gray-50">
                        <div>
                            <h2 className="text-lg font-semibold text-gray-800">Booking Details</h2>
                            <p className="text-sm text-gray-600">Booking Reference No: {paymentInfo.booking?.reference} </p>
                            <p className="text-sm text-gray-600">Booking Date: {formatDate(paymentInfo.booking?.created_at)} </p>
                            <p className="text-sm text-gray-600 capitalize">Payment Mode: {payment?.method}</p>
                            <p className="text-sm text-gray-600">Payment Date: {formatDate(payment?.created_at)}</p>
                        </div>
                        <div className="text-right">
                            <h3 className="text-sm text-gray-600">Total No. of Seats: <span className="font-semibold">{paymentInfo.booking?.no_of_seats}</span></h3>
                            <div className="my-3">
                                <h3 className="text-sm text-gray-600">Total Amount: <span className="font-semibold"> ₹ {paymentInfo.booking?.total_amount}</span></h3>
                                <h3 className="text-sm text-gray-600">Discount: <span className="font-semibold"> ₹ {paymentInfo.booking?.discount_amount}</span></h3>
                                <hr />
                                <h3 className="text-sm text-gray-600">Subtotal: <span className="font-semibold"> ₹ {paymentInfo.booking?.payable}</span></h3>
                                <hr />
                                <h3 className="text-sm font-bold text-gray-800">Paid Amount: ₹ {(payment.amount / 100).toFixed(2)}</h3>
                                <h3 className="text-sm italic text-gray-700">({numberToWords(payment.amount / 100)})</h3>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 text-center text-xs text-gray-500 border-t">
                        <p>System generated receipt. No signature or stamp required.</p>
                        <p className="mt-1">Thank you for choosing Carebus!</p>
                    </div>
                </div>
                <div className="p-4 flex justify-center gap-4">
                    <button onClick={handlePrint} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Print</button>
                    <button onClick={close} className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500">Close</button>
                </div>
            </Modal>
        </>
    );
}

export default PrintReceipt;
