import React, { useState, useEffect } from "react";
import { Button, Skeleton } from "@mantine/core";
import Policies from "./ScheduleInfo/Policies";
import { AirVentIcon, ChevronDownIcon } from "lucide-react";
import Amenities from "./ScheduleInfo/Amenities";
import PDPoints from "./ScheduleInfo/PDPoints";
import { useBooking } from "../context/BookingContext";
import BookingPanel from "./booking/BookingPanel";
import { PlugZapIcon } from "lucide-react";

const iconSet = [
  {
    name: "Blankets",
    image: "assets/images/icons/amenities/blanket.svg",
    icon: null,
  },
  {
    name: "Charging Point",
    image: "assets/images/icons/amenities/charger.svg",
    icon: <PlugZapIcon className="w-6" />,
  },
  {
    name: "Emergency exit",
    image: "assets/images/icons/amenities/emergencyexit.svg",
    icon: <PlugZapIcon className="w-6" />,
  },
  {
    name: "Fire Extinguisher",
    image: "assets/images/icons/amenities/fireextinguisher.svg",
  },
  {
    name: "Pillow",
    image: "assets/images/icons/amenities/pillow.svg",
  },
  {
    name: "Reading Light",
    image: "assets/images/icons/amenities/readinglamp.svg",
  },
  {
    name: "Water Bottle",
    image: "assets/images/icons/amenities/bottle.svg",
  },
  {
    name: "CC Camera",
    image: "assets/images/icons/amenities/cctv.svg",
  },
  {
    name: "First Aid Box",
    image: "assets/images/icons/amenities/firstaid.svg",
  },
  {
    name: "M Ticket",
    image: "assets/images/icons/amenities/ticket.svg",
  },
  {
    name: "Hammer (to break glass)",
    image: "assets/images/icons/amenities/breaker.svg",
  },
  {
    name: "Live Bus Tracking",
    image: "assets/images/icons/amenities/tracking.svg",
  },
  {
    name: "Free Pickup",
    image: "assets/images/icons/amenities/free_pickup.svg",
  },
];

const BookInfo = ({ data, loading }) => {
  const [activeSection, setActiveSection] = useState(null);
  const [amenities, setAmenities] = useState([]);
  const [priceCount, setPriceCount] = useState(0);
  const [originalFare, setOriginalFare] = useState(0);
  const [minimumFare, setMinimumFare] = useState(0);
  const [available, setAvailable] = useState(data.available_seats);
  const { bookingDetails, clearBooking } = useBooking();

  useEffect(() => {
    const priceParts = data.fare_str
      ? data.fare_str.split(",")
      : data.cost
        ? data.cost.split(",")
        : [];

    let fares = priceParts.map(item => parseFloat(item.split(":")[1]));
    let uniqueFares = [...new Set(fares)].sort((a, b) => a - b);

    setPriceCount(uniqueFares.length);

    if (uniqueFares.length === 1) {
      setOriginalFare(uniqueFares[0]);
    }

    if (uniqueFares.length > 1) {
      setMinimumFare(Math.min(...uniqueFares));
    }

    if (data?.amenities) {
      const parsedAmenities = JSON.parse(data.amenities);
      setAmenities(parsedAmenities);
    } else {
      setAmenities([]);
    }
  }, [data]);

  const toggleSection = (section) => {
    if (activeSection === section) {
      setActiveSection(null);
      clearBooking();
    } else {
      setActiveSection(section);
    }
  };

  useEffect(() => {
    if (bookingDetails.schedule) {
      setActiveSection("seatSection");
    } else {
      setActiveSection(null);
      clearBooking();
    }
  }, [bookingDetails.schedule]);

  const logImpDetails = async () => {
    // console.log(data);
  };

  return (
    <div
      className="mx-2 my-1 shadow-md rounded-lg border p-4"
      onClick={() => logImpDetails()}
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex flex-col md:w-4/6 gap-4">
          <div>
            {loading ? (
              <div className="flex flex-col gap-1">
                <Skeleton height={24} width="50%" radius="sm" />
                <Skeleton height={12} width="70%" radius="sm" />
              </div>
            ) : (
              <>
                <h2 className="text-lg font-semibold truncate">
                  {data.operator_service_name}
                </h2>
                <p className="text-gray-500 text-sm truncate">
                  {data.bus_type}
                </p>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            {loading ? (
              <>
                <Skeleton height={20} width="50%" radius="md" />
              </>
            ) : (
              <>
                {data.is_cancellable && (
                  <button
                    onClick={() => toggleSection("policiesSection")}
                    className="border border-gray-700 text-gray-700 px-2 py-0.5 text-xs font-bold rounded-full uppercase"
                  >
                    - Cancellable
                  </button>
                )}

                {data.is_ac_bus && (
                  <button className="">
                    <AirVentIcon className="w-6 mr-[-5px]" />
                  </button>
                )}

                {amenities.length > 0
                  ? amenities.slice(0, 2).map((am, i) => {
                    const icon = iconSet.find((icon) => icon.name == am);
                    return (
                      <div
                        key={i}
                        onClick={() => toggleSection("amenitiesSection")}
                        className="flex justify-center items-center mr-[-12px] "
                      // change
                      >
                        <img
                          src={
                            icon
                              ? icon.image
                              : "assets/images/icons/amenities/default.svg"
                          }
                          alt={icon ? icon.name : "Default Icon"}
                          className="w-6 h-6 mr-1 cursor-pointer opacity-40"

                        />
                      </div>
                    );
                  })
                  : null}
                {amenities && amenities.length > 2 ? (
                  <span
                    className="cursor-pointer"
                    onClick={() => toggleSection("amenitiesSection")}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      x="0px"
                      y="0px"
                      fill="#87888c"
                      stroke="#87888c"
                      opacity={0.6}
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      className="hover:fill-red-800 hover:stroke-red-800 transition-colors duration-300"
                    >
                      <path d="M 12 2 C 6.4889971 2 2 6.4889971 2 12 C 2 17.511003 6.4889971 22 12 22 C 17.511003 22 22 17.511003 22 12 C 22 6.4889971 17.511003 2 12 2 z M 12 4 C 16.430123 4 20 7.5698774 20 12 C 20 16.430123 16.430123 20 12 20 C 7.5698774 20 4 16.430123 4 12 C 4 7.5698774 7.5698774 4 12 4 z M 11 7 L 11 11 L 7 11 L 7 13 L 11 13 L 11 17 L 13 17 L 13 13 L 17 13 L 17 11 L 13 11 L 13 7 L 11 7 z"></path>
                    </svg>
                  </span>
                ) : null}
              </>
            )}
          </div>
        </div>

        <div className="flex flex-row gap-4 md:w-3/6 items-center justify-between text-center">
          {loading ? (
            <>
              <Skeleton height={20} width="50px" />
              <Skeleton height={12} width="70px" />
            </>
          ) : (
            <DepTime data={data} />
          )}

          {loading ? (
            <Skeleton height={12} width="90px" />
          ) : (
            <div className="flex flex-col flex-grow">
              <p className="text-gray-500 text-sm">
                {data.duration
                  .split(":")
                  .map(
                    (time, index) => `${time}${index === 0 ? "hrs" : "mins"}`
                  )
                  .join(" ")}
              </p>
            </div>
          )}

          {loading ? (
            <>
              <Skeleton height={20} width="50px" />
              <Skeleton height={12} width="70px" />
            </>
          ) : (
            <ArrivalTime data={data} />
          )}
        </div>

        <div className="flex flex-col md:w-2/6 items-end gap-2">
          <div className="text-right">
            <div className="flex gap-3">
              {loading ? (
                <Skeleton height={20} width="100px" />
              ) : priceCount > 1 ? (
                <p className="text-lg font-semibold text-emerald-600">
                  <span className="text-gray-500 text-xs">START FROM</span> ₹{" "}
                  {Math.round(minimumFare)}
                </p>
              ) : (
                <p className="text-lg font-semibold text-emerald-600">
                  ₹ {Math.round(originalFare)}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col md:w-1/6 items-end gap-2">
          <div className="text-right text-sm text-gray-500">
            {loading ? (
              <Skeleton height={12} width="80px" />
            ) : (
              <p>
                {available
                  ? `${available} Seats Left`
                  : `Sold Out`}
              </p>
            )}
          </div>
        </div>
      </div>

      <hr className="shadow-md my-2"></hr>
      {loading ? (
        <div className="flex justify-end">
          <Skeleton width="70%" radius="md" />
        </div>
      ) : (
        <div className="flex flex-wrap justify-end items-center gap-4">
          {/* Policies */}
          <div
            className="flex items-center gap-2"
            onClick={() => toggleSection("policiesSection")}
          >
            <h3 className="text-gray-600 text-md">Cancellation Policies</h3>
            <button className="btn text-blue-600 focus:outline-none hover:bg-gray-100 pt-1 rounded-md">
              <ChevronDownIcon className="w-6 text-gray-600" />
            </button>
          </div>

          {/* Amenities */}
          {amenities && amenities.length > 0 ? (
            <div
              className="flex items-center gap-2"
              onClick={() => toggleSection("amenitiesSection")}
            >
              <h3 className="text-gray-600 text-md">Amenities</h3>
              <button className="btn text-blue-600 focus:outline-none hover:bg-gray-100 pt-1 rounded-md">
                <ChevronDownIcon className="w-6 text-gray-600" />
              </button>
            </div>
          ) : null}

          {/* boarding & dropping points */}
          <div
            className="flex items-center gap-2"
            onClick={() => toggleSection("pickupsDropsSection")}
          >
            <h3 className="text-gray-600 text-md">
              Boarding & Dropping Points
            </h3>
            <button className="btn text-blue-600 focus:outline-none hover:bg-gray-100 pt-1 rounded-md">
              <ChevronDownIcon className="w-6 text-gray-600" />
            </button>
          </div>

          {/* seat select */}
          <div
            className="flex items-center"
            onClick={() => toggleSection("seatSection")}
          >
            <Button color="red" size="xs">
              {activeSection && activeSection === "seatSection" ? (
                "Hide"
              ) :
                "Select Seat"
              }
            </Button>
          </div>
        </div>
      )}

      {activeSection && activeSection === "policiesSection" ? (
        <Policies data={data} />
      ) : null}
      {activeSection && activeSection === "amenitiesSection" ? (
        <Amenities iconSet={iconSet} items={amenities} />
      ) : null}
      {activeSection && activeSection === "pickupsDropsSection" ? (
        <PDPoints data={data} />
      ) : null}
      {activeSection && activeSection === "seatSection" ? (
        <BookingPanel id={data.id} setAvailable={setAvailable} />
      ) : null}
    </div>
  );
};

export default BookInfo;

const ArrivalTime = ({ data }) => {
  const depDate = new Date(`${data.travel_date}T${data.dep_time}`);
  const [hours, minutes] = data.duration.split(":");
  const arrivalDate = new Date(depDate);
  arrivalDate.setHours(depDate.getHours() + parseInt(hours));
  arrivalDate.setMinutes(depDate.getMinutes() + parseInt(minutes));

  const arrDateStr = arrivalDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short"
  });

  const arrDate = new Date(`${data.travel_date}T${data.arr_time}`);

  const arrTimeStr = arrDate.toLocaleTimeString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });

  return (
    <div className="flex flex-col flex-grow">
      <p className="text-sm font-semibold uppercase">{arrTimeStr}</p>
      <p className="text-gray-400 text-sm">
        {arrDateStr}
      </p>
    </div>
  );
}

const DepTime = ({ data }) => {
  const depDate = new Date(`${data.travel_date}T${data.dep_time}`);

  const depTimeStr = depDate.toLocaleTimeString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });

  const depDateStr = depDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short"
  });

  return (
    <div className="flex flex-col flex-grow">
      <p className="text-sm font-semibold uppercase">{depTimeStr}</p>
      <p className="text-gray-400 text-sm">{depDateStr}</p>
    </div>
  );
}