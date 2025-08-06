import React from "react";

const WhyChooseUs = () => {
  return (
    <div>
      <section className="py-10">
        <div className="mx-4 md:mx-8 text-center">
          <h2 className="text-xl md:text-3xl text-gray-700 font-bold text-left md:mb-8">
            Why Choose CareBus for Bus Ticket Booking?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white text-gray-800 p-6 rounded-lg shadow-xl hover:shadow-2xl transition border">
              <div className="mb-6 flex justify-center">
                <img
                  src="assets/images/icons/booking.png"
                  alt="booking"
                  className="w-24 h-24"
                />
              </div>
              <h3 className="text-xl font-semibold mb-4">
                Easy and Quick Booking
              </h3>
              <p className="text-lg">
                Book your tickets in just a few clicks! Our user-friendly
                platform makes the booking process fast and simple.
              </p>
            </div>
            <div className="bg-white text-gray-800 p-6 rounded-lg shadow-xl hover:shadow-2xl transition border">
              <div className="mb-6 flex justify-center">
                <img
                  src="assets/images/icons/payment.png"
                  alt="booking"
                  className="w-24 h-24"
                />
              </div>
              <h3 className="text-xl font-semibold mb-4">
                Multiple Payment Options
              </h3>
              <p className="text-lg">
                Pay securely using various methods like credit cards, debit
                cards, or online wallets. Your transaction is safe with us.
              </p>
            </div>
            <div className="bg-white text-gray-800 p-6 rounded-lg shadow-xl hover:shadow-2xl transition border">
              <div className="mb-6 flex justify-center">
                <img
                  src="assets/images/icons/check.png"
                  alt="booking"
                  className="w-24 h-24"
                />
              </div>
              <h3 className="text-xl font-semibold mb-4">
                Instant Booking Confirmation
              </h3>
              <p className="text-lg">
                Receive an instant confirmation of your booking. No waiting,
                just a quick and seamless experience.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhyChooseUs;
