import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import useQueryParam from "../../config/hooks/useQueryParam";
import dayjs from "dayjs";

const DateFilter = () => {
  const [currentDate, setCurrentDate] = useState(dayjs());
  const travelDate = useQueryParam("travel_date");
  // Function to generate the days of the week (7 days from the current date)
  const getWeekDates = () => {
    const dates = [];
    const startDate = travelDate ? dayjs(travelDate) : dayjs();
    for (let i = -15; i < 15; i++) {
      const day = startDate.add(i, 'day');
      dates.push(day);
    }
    return dates;
  };

  const weekDates = getWeekDates();

  const formatDate = (date) => {
    const options = { weekday: "short", day: "numeric", month: "short" };
    return date.format('ddd, D MMM').toUpperCase();
  };

  // Slick Carousel Settings
  const settings = {
    infinite: true,
    slidesToShow: 7,
    slidesToScroll: 1,
    gap: 5,
    arrows: true,
    initialSlide: weekDates.findIndex(date => date.isSame(currentDate, 'day')),
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
        },
      },
    ],
  };

  const handleSelectDate = (date) => {
    const queryParams = new URLSearchParams(window.location.search);
    
    if (date.isSame(currentDate, 'day')) {
      return;
    }
    queryParams.set("travel_date", date.format('YYYY-MM-DD'));
    window.history.replaceState({}, "", `?${queryParams}`);
  };

  useEffect(() => {
    if (travelDate) {
      setCurrentDate(dayjs(travelDate));
    }
  }, [travelDate]);

  return (
    <div className="my-4 mx-8 relative">
      <Slider {...settings}>
        {weekDates.map((date, index) => {
          const isCurrentDate = currentDate.isSame(date, 'day');
          return (
            <div
              key={index}
              className={`border ${isCurrentDate ? "" : "border-r-gray-400"}`}
              onClick={() => handleSelectDate(date)}
            >
              <div
                className={`py-1 text-center cursor-pointer rounded-sm text-sm ${
                  isCurrentDate
                    ? "bg-red-400 text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                <span>{formatDate(date)}</span>
              </div>
            </div>
          );
        })}
      </Slider>
    </div>
  );
};

export default DateFilter;
