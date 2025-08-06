import { DatePickerInput } from "@mantine/dates";
import React, { useEffect, useState } from "react";
import "@mantine/dates/styles.css";
import "./search.css";
import { getData } from "../../config/api/utilities";
import { useNavigate } from "react-router-dom";
import useQueryParam from "../../config/hooks/useQueryParam";
import { Button } from "@mantine/core";

const HomeSearch = () => {
  const navigate = useNavigate();
  const [searchDate, setSearchDate] = useState(new Date());
  const [fromCity, setFromCity] = useState(null);
  const [toCity, setToCity] = useState(null);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [fromQuery, setFromQuery] = useState("");
  const [toQuery, setToQuery] = useState("");

  const originId = useQueryParam("origin_id");
  const destinationId = useQueryParam("dest_id");
  const travelDate = useQueryParam("travel_date");

  // get url parameters

  const formatCitiesData = (data) => {
    let rows = data.result;
    let keyNames = rows.shift();

    let formattedData = rows.map((row) => {
      return keyNames.reduce((obj, key, index) => {
        obj[key] = row[index];
        return obj;
      }, {});
    });

    // formattedData = formattedData.filter(city => city.origin_count >= 1);

    const cityNameCount = {};
    return formattedData.map((city) => {
      cityNameCount[city.name] = (cityNameCount[city.name] || 0) + 1;
      return {
        ...city,
        displayName:
          cityNameCount[city.name] > 1
            ? `${city.name} (${cityNameCount[city.name] - 1})`
            : city.name,
      };
    });
  };

  const getCities = async () => {
    try {
      setLoading(true);
      const cachedCities = localStorage.getItem("cities");
      if (cachedCities) {
        setCities(JSON.parse(cachedCities));
        return;
      }

      const citiesData = await getData("cities");
      let formatted = formatCitiesData(citiesData);
      setCities(formatted);
      localStorage.setItem("cities", JSON.stringify(formatted));
    } catch (err) {
      setError("Failed to fetch cities");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const swapCities = () => {
    const tempQuery = fromQuery;
    setFromQuery(toQuery);
    setToQuery(tempQuery);

    const tempCity = fromCity;
    setFromCity(toCity);
    setToCity(tempCity);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fromCity?.name || !toCity?.name || !searchDate) {
      alert("Please fill in all fields");
      return;
    }
    // Navigate to search page with params
    let trvDate = searchDate.toISOString().split('T')[0];

    navigate(
      `/buses?origin_id=${fromCity.id}&dest_id=${toCity.id
      }&travel_date=${trvDate}`
    );
  };

  const filterCities = (query) => {
    if (!query || query.length < 2) return [];
    return cities
      .filter((city) => city.name.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 10);
  };

  const handleCitySelect = (city, isFrom) => {
    if (isFrom) {
      setFromCity(city);
      setFromQuery(city.name);
      document.getElementById("fromCitiesDropdown").classList.add("hidden");
    } else {
      setToCity(city);
      setToQuery(city.name);
      document.getElementById("toCitiesDropdown").classList.add("hidden");
    }
  };


  useEffect(() => {
    getCities();
  }, []);

  useEffect(() => {
    if (cities.length > 0) {
      if (originId) {
        const originCity = cities.find(city => city.id == originId);
        if (originCity) {
          setFromCity(originCity);
          setFromQuery(originCity.name);
        }
      }
      // Set toCity based on query param
      if (destinationId) {
        const destCity = cities.find(city => city.id == destinationId);
        if (destCity) {
          setToCity(destCity);
          setToQuery(destCity.name);
        }
      }
      // Set travel date based on query param
      if (travelDate) {
        const date = new Date(travelDate);
        if (!isNaN(date.getTime())) { // Check if date is valid
          setSearchDate(date);
        }
      }
    }
  }, [cities, originId, destinationId, travelDate]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      const fromDropdown = document.getElementById("fromCitiesDropdown");
      const toDropdown = document.getElementById("toCitiesDropdown");

      if (!event.target.closest("#fromInputDiv")) {
        fromDropdown?.classList.add("hidden");
      }
      if (!event.target.closest("#toInputDiv")) {
        toDropdown?.classList.add("hidden");
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative bg-gray-50 p-3 md:p-4 rounded-xl shadow-lg md:mt-0 mx-2 md:mx-28">
      <form
        onSubmit={handleSubmit}
        className="w-full flex gap-2 flex-col md:flex-row md:items-center "
      >
        <div className="flex w-full gap-2 relative">
          {/* origin */}
          <div className="w-full" id="fromInputDiv">
            <div className="border rounded-lg flex items-center justify-start py-1">
              <img
                src="assets/images/icons/get-on-bus.svg"
                alt="get-on"
                className="w-6 h-6 mx-2"
              />
              <input
                type="text"
                value={fromQuery}
                onChange={(e) => setFromQuery(e.target.value)}
                onFocus={() =>
                  document
                    .getElementById("fromCitiesDropdown")
                    .classList.remove("hidden")
                }
                placeholder="From"
                className="w-full font-bold flex-1 p-3 text-sm text-gray-950 bg-transparent focus:ring-none outline-none"
              />
            </div>
            <div
              id="fromCitiesDropdown"
              className="hidden max-h-64 overflow-y-auto absolute z-10 w-full max-w-xs mt-1 bg-white border rounded-lg shadow-lg"
            >
              {fromQuery &&
                fromQuery.length > 1 &&
                filterCities(fromQuery).map((city) => (
                  <div
                    key={city.id}
                    className="flex gap-2 p-2 hover:bg-gray-100 cursor-pointer text-sm"
                    onClick={() => handleCitySelect(city, true)}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="size-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                      />
                    </svg>

                    {city.name}
                  </div>
                ))}
            </div>
          </div>
          {/* swap icon */}
          <div className=" flex justify-center md:w-auto w-full">
            <button
              onClick={swapCities}
              type="button"
              className="rounded-full p-2 bg-gray-100 shadow-xl hover:bg-gray-200 transition focus:ring-2 focus:ring-red-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                fill="none"
              >
                <rect width="32" height="32" fill="#fff" rx="16"></rect>
                <g
                  stroke="#1A1A1A"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.25"
                >
                  <path d="M24.167 14.834H7.834M7.834 14.833 13.667 9M7.833 18.332h16.333M24.166 18.333l-5.833 5.833"></path>
                  <circle cx="16" cy="16" r="13.375"></circle>
                </g>
              </svg>
            </button>
          </div>
          {/* destination */}
          <div className="w-full" id="toInputDiv">
            <div className="border rounded-lg flex items-center justify-start py-1">
              <img
                src="assets/images/icons/get-off-bus.svg"
                alt="get-on"
                className="w-6 h-6 mx-2"
              />
              <input
                type="text"
                value={toQuery}
                onChange={(e) => setToQuery(e.target.value)}
                onFocus={() =>
                  document
                    .getElementById("toCitiesDropdown")
                    .classList.remove("hidden")
                }
                placeholder="To"
                className="w-full font-bold flex-1 p-3 text-sm text-gray-950 bg-transparent focus:ring-none outline-none"
              />
            </div>
            <div
              id="toCitiesDropdown"
              className="hidden absolute max-h-64 overflow-y-auto  z-10 w-full max-w-xs mt-1 bg-white border rounded-lg shadow-lg"
            >
              {filterCities(toQuery).map((city) => (
                <div
                  key={city.id}
                  className="p-2 flex gap-2 hover:bg-gray-100 cursor-pointer text-sm"
                  onClick={() => handleCitySelect(city, false)}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="size-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                    />
                  </svg>

                  {city.name}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          className="flex flex-col md:flex-row md:items-center border rounded-lg px-2 py-2 w-full md:w-3/5"
          id="datePickerDiv"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className={`w-8 h-8 mr-1 text-[#000]`}
          >
            <path d="M12.75 12.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM7.5 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM8.25 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM9.75 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM10.5 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM12 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM12.75 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM14.25 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM15 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM16.5 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM15 12.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM16.5 13.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" />
            <path
              fillRule="evenodd"
              d="M6.75 2.25A.75.75 0 0 1 7.5 3v1.5h9V3A.75.75 0 0 1 18 3v1.5h.75a3 3 0 0 1 3 3v11.25a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3V7.5a3 3 0 0 1 3-3H6V3a.75.75 0 0 1 .75-.75Zm13.5 9a1.5 1.5 0 0 0-1.5-1.5H5.25a1.5 1.5 0 0 0-1.5 1.5v7.5a1.5 1.5 0 0 0 1.5 1.5h13.5a1.5 1.5 0 0 0 1.5-1.5v-7.5Z"
              clipRule="evenodd"
            />
          </svg>

          <DatePickerInput
            placeholder="dd-mm-yyyy"
            className="mr-2 border-none"
            value={searchDate}
            onChange={(date) => setSearchDate(date)}
            minDate={new Date()}
          />
          <div className="flex gap-1 mt-2 md:mt-0">
            <button
              type="button"
              onClick={() => setSearchDate(new Date())}
              className="text-xs text-gray-700 hover:text-red-500 font-semibold bg-red-100 px-2 py-2 rounded-lg"
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => {
                const tomorrow = new Date();
                tomorrow.setDate(tomorrow.getDate() + 1);
                setSearchDate(tomorrow);
              }}
              className="text-xs text-gray-700 hover:text-red-500 font-semibold bg-red-100 px-2 py-2 rounded-lg"
            >
              Tomorrow
            </button>
          </div>
        </div>

        <div className="w-full flex-1">
          <div className="">
            <Button
              type="submit"
              color="red"
            >
              Search Buses
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default HomeSearch;
