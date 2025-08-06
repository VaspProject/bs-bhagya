import React, { useEffect, useRef, useState } from 'react'
import { getData } from '../../../config/api/utilities';
import TicketPolicies from './TicketPolicies';
import dayjs from 'dayjs';
import { ActionIcon, Button } from '@mantine/core';
import printJS from 'print-js';
import { useNavigate } from 'react-router-dom';
import { MoveLeftIcon } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';


const humanReadableDate = (date_string) => {
  return dayjs(date_string).format('dddd, MMMM D, YYYY');
}

const TicketDetails = ({ ticket }) => {
  const navigate = useNavigate();
  const [ticketDetails, setTicketDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const ticketRef = useRef(null);
  const {user}=useAuth();

  useEffect(() => {
    loadDetails();
  }, [ticket]);

  const loadDetails = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await getData(`/ticket-details/${ticket}`);
      const parsed = JSON.parse(response.confirm_response);
      if (parsed && parsed.ticket_details) {
        setTicketDetails({
          ...parsed.ticket_details,
          booking: {
            contact_person: response.contact_person,
            phone: response.phone,
            email: response.email,
            amount: response.payable,
          }
        });
      } else {
        setError('No ticket details found');
      }
    } catch (err) {
      setError(err.message || 'Failed to load ticket details');
    } finally {
      setIsLoading(false);
    }
  }

  const handlePrint = () => {
    if (!ticketRef.current) return;

    printJS({
      printable: ticketRef.current,
      type: 'html',
      documentTitle: `Ticket_${ticketDetails.ticket_number}`,
      targetStyles: ['*'],
      header: null,
      maxWidth: 1200,
      style: `
        @page {
          margin-top: 10mm;
        }
        @media print {
          *{
            -webkit-print-color-adjust:exact;  
            word-wrap: break-word;
            overflow-wrap: break-word;
            word-break: normal;
          }
          body {
            margin: 0;
            padding: 0;
          }
         
          .keep-together {
            page-break-inside: avoid;
          }
          
          .break-after {
            page-break-after: always;
          }
          
          h1, h2, h3 {
            page-break-after: avoid;
          }
          p, li {
            max-width: 100%;
            white-space: normal;
            text-align: justify;
            margin-bottom: 0.5em;
            line-height: 1.5;
          }

          .text-justify {
            text-align: justify;
          }

          .text-sm {
            font-size: 0.875rem;
            line-height: 1.25rem;
          }
        }
      `
    });
  };
  const handleBack = () => {
    if(user){
      navigate('/user/tickets');
    }else{
      navigate('/get/ticket');
    }
  }
  if (isLoading) {
    return (
      <div className="min-h-[80vh] w-full flex items-center justify-center">
        <p>Loading ticket details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[80vh] w-full flex items-center justify-center">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-[80vh] w-full flex flex-col items-center p-4">
        <div className="w-[720px] flex justify-between gap-2 mb-4">
          <ActionIcon variant="default" size="xl" aria-label="Back" onClick={handleBack}>
            <MoveLeftIcon className='p-1'/>
          </ActionIcon>
          
          <Button color='red' onClick={handlePrint}>
            Print
          </Button>
        </div>
        <div className="w-[720px]">
          <div ref={ticketRef} className="w-full flex flex-col">

            <div className="keep-together pink-bg-color bg-[#ed3b71] flex flex-col p-10">
              <div className="flex w-full items-center">
                <div className="w-1/3 flex justify-start">
                  <div className="p-2 bg-white rounded-lg shadow-md">
                    <img src="/assets/images/logo.png" alt="Logo" className="h-16" />
                  </div>
                </div>

                <div className="w-2/3 text-white text-right">
                  <h1 className="text-lg font-bold">careBus Ticket Information</h1>
                  <p className="text-sm mt-2">
                    {ticketDetails.origin} - {ticketDetails.destination} on {humanReadableDate(ticketDetails.travel_date)}
                  </p>
                </div>
              </div>

              <div className="w-full my-6 border-t border-white"></div>

              <div className="w-full flex flex-col gap-2 text-white text-sm">
                <p>Ticket Number: <strong>{ticketDetails.ticket_number}</strong></p>
                <p>Operator PNR No: <strong>{ticketDetails.operator_pnr}</strong></p>
              </div>

            </div>

            <div className="keep-together mt-6 flex flex-col text-gray-800 text-sm px-5 text-justify">
              <p className="font-semibold">Hey {ticketDetails.booking?.contact_person},</p>
              <p className="mt-2">
                Thank you for booking your bus ticket with carebus. Here are the
                ticket details for your upcoming trip from {ticketDetails.origin} to {ticketDetails.destination} on {humanReadableDate(ticketDetails.travel_date)}
              </p>
            </div>

            <div className="keep-together mt-6 flex flex-col text-gray-800 text-sm ">
              <div className="bg-[#ed3b71] text-white py-3 px-10 font-bold text-lg">
                Ticket Details
              </div>
            </div>

            <div className="mt-4 mb-14 flex flex-col text-sm text-gray-600 px-10">
              {/* datetime */}
              <div className="keep-together">
                <div>
                  <p>Journey Date and Time</p>
                  <p className="text-black font-bold">
                    {ticketDetails.boarding_point_details?.dep_date_time}
                  </p>
                </div>
              </div>

              {/* bus details */}
              <div className="keep-together mt-5">
                <div>
                  <p>Bus Details</p>
                  <p className="text-black font-bold">{ticketDetails.travels}</p>
                  <p>{ticketDetails.bus_type}</p>
                </div>
              </div>


              {/* payment */}
              <div className="keep-together mt-5">
                <div>
                  <p>Amount Paid</p>
                  <p className="text-black font-bold">Rs. {ticketDetails.booking?.amount}</p>
                  <p>(inclusive of GST and service charge, if any)</p>
                </div>
              </div>

              {/* boarding & dropping */}
              <div className="keep-together mt-5">
                <div>
                  <p>Boarding Point</p>
                  <p className="text-black"> <span className="font-semibold">{ticketDetails.origin}</span>, {ticketDetails.boarding_point_details?.name}</p>
                  <p>{ticketDetails.boarding_point_details?.boarding_stage_address}</p>
                  <p>Landmark: {ticketDetails.boarding_point_details?.landmark}</p>
                  <p>Contact: {ticketDetails.boarding_point_details?.contact_numbers}</p>
                </div>
              </div>
              <div className="keep-together mt-5">
                <div>
                  <p>Dropping Point</p>
                  <p className="text-black"> <span className="font-semibold">{ticketDetails.destination}</span>, {ticketDetails.drop_off_details?.name}</p>
                  <p>{ticketDetails.drop_off_details?.drop_off_address}</p>
                  <p>Landmark: {ticketDetails.drop_off_details?.landmark}</p>
                  <p>Contact: {ticketDetails.drop_off_details?.contact_numbers}</p>
                </div>
              </div>

              {/* passenger details */}
              <div className="keep-together mt-5 grid grid-cols-1 gap-1">
                <div className="flex justify-between">
                  <div className='flex-1'>
                    <p className="text-gray-400 font-bold">Passenger Details</p>
                  </div>
                  <div className="min-w-[20%] pr-16 text-right">
                    <p className="text-gray-400 font-bold">Seat No</p>
                  </div>
                </div>
                {ticketDetails.passenger_details?.map((pd, i) => (
                  <div key={i} className="flex justify-between">
                    <div className='flex-1'>
                      <p className="text-black font-bold">{pd.title + ' ' + pd.name}</p>
                      <p>{pd.age}Yrs, {pd.gender == 'F' ? 'Female' : 'Male'}</p>
                    </div>
                    <div className="pr-16">
                      <p className="text-black font-bold">{pd.seat_no}</p>
                    </div>
                  </div>
                ))}
              </div>

            </div>

            <div className="w-full">
              <TicketPolicies />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default TicketDetails

