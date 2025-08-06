import React, { useEffect, useState } from 'react'
import MasterLayout from '../../layouts/MasterLayout'
import { postData } from '../../config/api/utilities';
import { useNavigate } from 'react-router-dom';



const BookingCheck = () => {
  const [ticket, setTicket] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const [formInfo, setFormInfo] = useState({
    ticketNumber: '',
    phone: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const response = await postData('/user/ticket', formInfo);

    if (response.ticket) {
      setTicket(response.ticket);
      setIsLoading(false);
      setError(null);
    } else {
      setTicket(null);
      setError(response.error?.response?.data.message);
      setIsLoading(false);
    }
  };


  useEffect(() => {
    if (ticket) {
      navigate(`/ticket/${ticket}`)
    }
  }, [ticket])


  return (
    <MasterLayout>
      <div className="w-full min-h-[80vh] flex flex-col ">
        {/* Header */}
        <div className="w-full flex items-center justify-start bg-red-800 text-orange-300 px-14 py-4">
          <div className="flex gap-1 ">
            <h1 className="text-2xl text-gray-100 ">
              PRINT TICKET
            </h1>
          </div>
        </div>

        {/* Centered Card */}
        <div className="bg-white shadow-lg rounded-xl p-8 w-[60%] mx-auto my-8">
          <div className="text-center">
            <p className="text-xl text-gray-500 pt-3">
              Verify your details, and Print your tickets
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="pt-10 flex flex-row items-center justify-between gap-16 flex-wrap">
            {error ? (
              <div className="w-full flex items-center justify-center">
                <p className="text-red-500">{error}</p>
              </div>
            ) : null}
            <div className="flex-1">
              <label className="block text-gray-500 font-semibold text-sm mb-2">
                Ticket Number
              </label>
              <input
                type="text"
                value={formInfo.ticketNumber}
                onChange={e => setFormInfo((prev) => ({ ...prev, ticketNumber: e.target.value }))}
                className="w-full px-3 py-3 bg-gray-100 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Enter Ticket Number"
              />
            </div>

            <div className="flex-1">
              <label className="block text-gray-500 font-semibold text-sm mb-2">
                Mobile Number
              </label>
              <div className="flex border rounded-lg overflow-hidden bg-gray-100">
                <span className="bg-gray-100 border-r px-4 py-3 text-sm focus:outline-none">
                  +91
                </span>
                <input
                  type="tel"
                  value={formInfo.phone}
                  onChange={e => setFormInfo((prev) => ({ ...prev, phone: e.target.value }))}
                  className="w-full px-3 py-3 bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Enter Mobile Number"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={!formInfo.ticketNumber || !formInfo.phone || formInfo.phone.length < 10}
              className="bg-red-500 mt-7 text-white px-6 py-[14px] rounded-lg hover:bg-red-600 transition"
            >
              Submit
            </button>

          </form>
        </div>
      </div>
    </MasterLayout>
  )
}

export default BookingCheck