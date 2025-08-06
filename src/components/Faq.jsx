import React, { useState } from 'react';

const Faq = () => {
  // State to track which FAQ item is open
  const [activeIndex, setActiveIndex] = useState(null);

  // Function to handle the opening/closing of FAQ items
  const toggleAnswer = (index) => {
    setActiveIndex(activeIndex === index ? null : index); // Toggle active index
  };

  return (
    <section className="py-10 bg-gray-50">
      <div className="mx-4 md:mx-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-700 md:mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6 bg-[f4f4f4] shadow-lg p-10 border">
          {/* FAQ Item 1 */}
          <div className="border-b pb-4">
            <button
              onClick={() => toggleAnswer(0)}
              className="w-full text-xl text-left text-gray-700 font-semibold flex justify-between items-center hover:text-blue-500 focus:outline-none"
            >
              <span>What is the bus booking process?</span>
              <span className="text-xl" aria-hidden="true">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className={`size-6 transition-transform duration-300 ${activeIndex === 0 ? 'rotate-180' : ''}`}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                </svg>
              </span>
            </button>
            {activeIndex === 0 && (
              <p className="text-gray-600 mt-2 text-xl">
                You can book a bus online through our website by selecting your route, date, and time of travel. Payment can be made via various methods like credit/debit cards, net banking, or digital wallets. Once your booking is confirmed, you will receive an email or SMS with your ticket and travel details. You can also track your bus in real-time for added convenience. For cancellations or changes, simply log in to your account, and manage your booking effortlessly. Our platform ensures a secure and seamless experience from booking to travel.
              </p>
            )}
          </div>

          {/* FAQ Item 2 */}
          <div className="border-b pb-4">
            <button
              onClick={() => toggleAnswer(1)}
              className="w-full text-xl text-left text-gray-700 font-semibold flex justify-between items-center hover:text-blue-500 focus:outline-none"
            >
              <span>How do I cancel my booking?</span>
              <span className="text-xl" aria-hidden="true">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className={`size-6 transition-transform duration-300 ${activeIndex === 1 ? 'rotate-180' : ''}`}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                </svg>
              </span>
            </button>
            {activeIndex === 1 && (
              <p className="text-gray-600 mt-2 text-xl">
                You can cancel your booking directly from your account by visiting the 'My Bookings' section. Simply select the booking you wish to cancel and follow the prompts. Depending on the cancellation policy, you may receive a full or partial refund. If you face any issues or need assistance with the cancellation process, feel free to contact our customer support team via email, phone, or live chat. Our dedicated support staff is available 24/7 to help with any inquiries, refund requests, or changes to your booking.
              </p>
            )}
          </div>

          {/* FAQ Item 3 */}
          <div className="border-b pb-4">
            <button
              onClick={() => toggleAnswer(2)}
              className="text-lg xl w-full text-left text-gray-700 font-semibold flex justify-between items-center hover:text-blue-500 focus:outline-none"
            >
              <span>Is there any discount for group bookings?</span>
              <span className="text-xl" aria-hidden="true">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className={`size-6 transition-transform duration-300 ${activeIndex === 2 ? 'rotate-180' : ''}`}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                </svg>
              </span>
            </button>
            {activeIndex === 2 && (
              <p className="text-gray-600 mt-2 text-xl">
                Yes, we offer discounts for group bookings. Whether you’re planning a corporate trip, family gathering, or any other group travel, we can provide special pricing based on the number of passengers. To get more details about available discounts for your group size, please reach out to our customer service team. They will assist you with personalized pricing options, help with the booking process, and ensure your group enjoys a seamless travel experience.
              </p>
            )}
          </div>

          {/* FAQ Item 4 */}
          <div className="border-b pb-4">
            <button
              onClick={() => toggleAnswer(3)}
              className="w-full text-xl text-left text-gray-700 font-semibold flex justify-between items-center hover:text-blue-500 focus:outline-none"
            >
              <span>What should I do if my bus is delayed?</span>
              <span className="text-xl" aria-hidden="true">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className={`size-6 transition-transform duration-300 ${activeIndex === 3 ? 'rotate-180' : ''}`}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                </svg>
              </span>
            </button>
            {activeIndex === 3 && (
              <p className="text-gray-600 mt-2 text-xl">
                In case of a delay, you will be notified via email or SMS as soon as we have updated information about your bus. We understand how important it is to stay informed, so we also offer real-time updates on our website and mobile app. You can check the status of your bus, including estimated arrival times, any route changes, and the current location of the bus.
              </p>
            )}
          </div>

          {/* FAQ Item 5 */}
          <div className="pb-4">
            <button
              onClick={() => toggleAnswer(4)}
              className="w-full text-xl text-left text-gray-700 font-semibold flex justify-between items-center hover:text-blue-500 focus:outline-none"
            >
              <span>How can I contact customer support?</span>
              <span className="text-xl" aria-hidden="true">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className={`size-6 transition-transform duration-300 ${activeIndex === 4 ? 'rotate-180' : ''}`}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                </svg>
              </span>
            </button>
            {activeIndex === 4 && (
              <p className="text-gray-600 mt-2 text-xl">
                You can contact customer support through multiple channels for your convenience. Visit our website’s 'Contact Us' page for live chat options or submit a support ticket. Alternatively, you can reach us by calling our helpline, which is available 24/7 to assist with any inquiries or issues you may have.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;
