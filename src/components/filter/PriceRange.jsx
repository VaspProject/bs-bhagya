import React, { useState, useEffect } from "react";
import { RangeSlider, Skeleton } from "@mantine/core";
import { useFilter } from "../../context/FilterContext";
import { useSchedule } from "../../context/ScheduleContext";

const getMinPrice = (fare_str) => {
  if (!fare_str) return 0; 
  const priceParts = fare_str.split(",");
  const fares = priceParts.map((item) => {
    const px = item.split(":")[1];
    return parseFloat(px) || 0;
  });
  return Math.min(...fares);
};

const getMaxPrice = (fare_str) => {
  if (!fare_str) return 0;
  const priceParts = fare_str.split(",");
  const fares = priceParts.map((item) => {
    const px = item.split(":")[1];
    return parseFloat(px) || 0;
  });
  return Math.max(...fares);
};

const PriceRange = ({ loading }) => {
  const { items, filterOptions, updateFilterOptions } = useSchedule(); // Use the context
  
  const [initialRange, setInitialRange] = useState([0, 5000]);
  const [priceRange, setPriceRange] = useState([0, 5000]);

  useEffect(() => {
    if (!loading && items?.length > 0) {
      const allPrices = items.map((item) => getMinPrice(item.fare_str));
      const allMaxPrices = items.map((item) => getMaxPrice(item.fare_str));
      const initialMin = Math.min(...allPrices);
      const initialMax = Math.max(...allMaxPrices);

      const adjustedInitialMin = initialMin < 500 ? 0 : initialMin - 50;
      const adjustedInitialMax = initialMax > 2000 ? initialMax + 100 : initialMax + 50;
      // const adjustedInitialMin = initialMin < 500 ? 0 : initialMin - 10;
      // const adjustedInitialMax = initialMax + 10;
      setInitialRange([adjustedInitialMin, adjustedInitialMax]);
      setPriceRange([adjustedInitialMin, adjustedInitialMax]);
    }
  }, [items]);


  const filterItems = (finalRange) => {
    let updatedFiltering = [...filterOptions.filtering];
    if (finalRange[0] !== finalRange[1]) {
      if (!updatedFiltering.includes("price")) {
        updatedFiltering.push("price");
      }
    } else {
      updatedFiltering = updatedFiltering.filter((filter) => filter !== "price");
    }
    updateFilterOptions({ priceRange: finalRange, filtering: updatedFiltering });
  };

  return (
    <div className="bg-[#fff] rounded-lg shadow-md py-8 sm:p-3">
      <h3 className="font-semibold text-gray-900 text-sm sm:text-base">
        Price Range
      </h3>
      <div className="mt-4 mb-4 sm:mt-3">
        {loading ? (
          <Skeleton height={18} radius="xl" />
        ) : (
          <RangeSlider
            value={priceRange}
            onChange={setPriceRange}
            onChangeEnd={filterItems}
            min={initialRange[0]}
            max={initialRange[1]}
            step={10}
            marks={[
              { value: priceRange[0], label: `₹${priceRange[0]}` },
              { value: priceRange[1], label: `₹${priceRange[1]}` },
            ]}
          />
        )}
      </div>
    </div>
  );
};

export default PriceRange;
