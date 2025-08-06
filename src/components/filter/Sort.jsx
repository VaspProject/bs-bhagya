import { ArrowDownNarrowWideIcon, ArrowUpWideNarrowIcon } from "lucide-react";
import React, { useState } from "react";

const Sort = ({ items, setItems }) => {
  const [sortConfig, setSortConfig] = useState([
    { type: "departure", order: "asc", active: true },
    { type: "duration", order: "asc", active: false },
    { type: "arrival", order: "asc", active: false },
  ]);
 const getFair = (fare_str) => {
    const priceParts = fare_str.split(",");
    if (priceParts.length === 1) {
      return parseFloat(priceParts[0].split(":")[1]);
    }

    if (priceParts.length > 1) {
      let fares = [];
      priceParts.forEach((item) => {
        let px = item.split(":")[1];
        fares.push(px);
      });
      return Math.min(...fares);
    }
    return 0;
 }
  
  const handleSort = (criteria) => {
    console.log(criteria);

    setSortConfig((prevConfig) => {
      const newOrder = prevConfig.order === "asc" ? "desc" : "asc";
      return { type: criteria, order: newOrder, active: true };
    });

    const sortedItems = [...items].sort((a, b) => {
      
      const orderMultiplier = sortConfig.order === "asc" ? 1 : -1;

      if (sortConfig.type == "departure") {
        return orderMultiplier * a.dep_time.localeCompare(b.dep_time);
      } else if (sortConfig.type == "duration") {
        return orderMultiplier * a.duration.localeCompare(b.duration);
      } else if (sortConfig.type == "arrival") {
        return orderMultiplier * a.arr_time.localeCompare(b.arr_time);
      } else if (sortConfig.type == "fare") {
        return orderMultiplier * (getFair(a.fare_str) - getFair(b.fare_str));
      } else if (sortConfig.type == "seats") {
        return orderMultiplier * (a.available_seats - b.available_seats);
      }
      return 0;
    });
    setItems(sortedItems);
  };

  return (
    <div className="flex items-center my-4 mx-2">
      <div className="w-full md:w-2/5">
        <p className="text-gray-800">
          <span className="text-gray-800 font-semibold">{items.length} Buses</span> found
        </p>
      </div>

      <div className="w-full md:w-2/4 flex space-x-6">
        <span className="text-gray-500">SORT BY:</span>
        <button
          className={`text-sm flex gap-1 items-center ${(sortConfig.type=='departure' && sortConfig.active) ?'text-gray-700':'text-gray-400'}`}
          onClick={() => handleSort("departure")}
        >
          Departure
          {sortConfig.type === "departure" && sortConfig.order === "asc" ? (
            <ArrowUpWideNarrowIcon className={`w-3 h-3 `} />
          ) : (
            <ArrowDownNarrowWideIcon className={`w-3 h-3`} />
          )}
        </button>
        <button
          className={`text-sm flex gap-1 items-center ${(sortConfig.type=='duration' && sortConfig.active) ?'text-gray-700':'text-gray-400'}`}
          onClick={() => handleSort("duration")}
        >
          Duration
          {sortConfig.type === "duration" && sortConfig.order === "asc" ? (
             <ArrowUpWideNarrowIcon className={`w-3 h-3 `} />
            ) : (
              <ArrowDownNarrowWideIcon className={`w-3 h-3`} />
          )}
        </button>
        <button
          className={`text-sm flex gap-1 items-center ${(sortConfig.type=='arrival' && sortConfig.active) ?'text-gray-700':'text-gray-400'}`}
          onClick={() => handleSort("arrival")}
        >
          Arrival
          {sortConfig.type === "arrival" && sortConfig.order === "asc" ? (
             <ArrowUpWideNarrowIcon className={`w-3 h-3 `} />
            ) : (
              <ArrowDownNarrowWideIcon className={`w-3 h-3`} />
          )}
        </button>
      </div>
      <div className="w-full md:w-1/4 flex space-x-8 pl-12">
        <button
          className={`text-sm flex gap-1 items-center ${(sortConfig.type=='fare' && sortConfig.active) ?'text-gray-700':'text-gray-400'}`}
          onClick={() => handleSort("fare")}
        >
          Fare
          {sortConfig.type === "fare" && sortConfig.order === "asc" ? (
             <ArrowUpWideNarrowIcon className={`w-3 h-3 `} />
            ) : (
              <ArrowDownNarrowWideIcon className={`w-3 h-3`} />
          )}
        </button>
        <button
          className={`text-sm flex gap-1 items-center ${(sortConfig.type=='seats' && sortConfig.active) ?'text-gray-700':'text-gray-400'}`}
          onClick={() => handleSort("seats")}
        >
          Seats Availability
          {sortConfig.type === "seats" && sortConfig.order === "asc" ? (
             <ArrowUpWideNarrowIcon className={`w-3 h-3 `} />
            ) : (
              <ArrowDownNarrowWideIcon className={`w-3 h-3`} />
          )}
        </button>
      </div>
    </div>
  );
};

export default Sort;
