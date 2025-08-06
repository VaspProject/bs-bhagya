import { Skeleton } from "@mantine/core";
import React, { useState, useEffect } from "react";
import { useSchedule } from "../../context/ScheduleContext";


const getIds = (from, to, data) => {
  const timeToMinutes = (time) => {
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
  };

  return data
    .filter((itm) => {
      const depTime = timeToMinutes(itm.dep_time);
      return depTime >= from * 60 && depTime < to * 60;
    })
    .map((itm) => itm.id);
};

const DepartureTime = ({ loading }) => {
  const { items, filterOptions, updateFilterOptions, filteredItems, previousItems, setPreviousItems } = useSchedule();

  const [timeOptions, setTimeOptions] = useState([
    {
      from: 0,
      to: 6,
      label: "Before 6 am",
      checked: false,
      itemIds: [],
      iconPath: "assets/images/icons/sunrise.jpeg"
    },
    {
      from: 6,
      to: 12,
      label: "6 am to 12 pm",
      checked: false,
      itemIds: [],
      iconPath: "assets/images/icons/day.jpeg"
    },
    {
      from: 12,
      to: 18,
      label: "12 pm to 6 pm",
      checked: false,
      itemIds: [],
      iconPath: "assets/images/icons/sunset.jpeg"
    },
    {
      from: 18,
      to: 24,
      label: "After 6 pm",
      checked: false,
      itemIds: [],
      iconPath: "assets/images/icons/night.jpeg"
    },
  ]);

  useEffect(() => {
    if (filteredItems) {
      const updatedTimeOptions = timeOptions.map((opt) => {
        const source = (filterOptions.filtering[filterOptions.filtering.length - 1] !== "deptime" || filterOptions.filtering.length < 1) ? filteredItems : previousItems;
        const ids = [...new Set(getIds(opt.from, opt.to, source))]; // Ensure unique IDs
        return { ...opt, itemIds: ids };
      });

      const updatedOptionsWithCheckedState = updatedTimeOptions.map((optx) => {
        const isChecked = filterOptions.depTime?.some((range) => range.from === optx.from && range.to === optx.to);
        return { ...optx, checked: isChecked };
      });

      setTimeOptions(updatedOptionsWithCheckedState);
    }
  }, [filteredItems]); // Ensure all dependencies are included

  // Handle checkbox change
  const handleCheck = (index) => {
    const updatedTimeOptions = [...timeOptions];
    updatedTimeOptions[index].checked = !updatedTimeOptions[index].checked;
    setTimeOptions(updatedTimeOptions);
    // Get selected time ranges
    const selectedTimeRanges = updatedTimeOptions
      .filter((opt) => opt.checked)
      .map((opt) => ({ from: opt.from, to: opt.to }));

    if (filterOptions.filtering?.at(-1) !== "deptime") {
      setPreviousItems(filteredItems);
    }

    let fx = [...filterOptions.filtering];

    if (selectedTimeRanges.length) {
      if (!fx.includes("deptime")) {
        fx.push("deptime");
        setPreviousItems(filteredItems);
      }
    } else {
      fx = fx.filter((item) => item !== "deptime");
    }

    updateFilterOptions({ depTime: selectedTimeRanges, filtering: fx });
  };

  return (
    <div className="bg-[#fff] rounded-lg shadow-md p-4 sm:p-3">
      <h3 className="font-semibold text-gray-900 text-sm sm:text-base">
        Departure Time
      </h3>
      <div className="space-y-2 mt-4 sm:mt-3">
        {timeOptions.map((option, index) =>
          loading ? (
            <div className="flex items-center" key={index}>
              <Skeleton height={20} circle mr="sm" />
              <div className="w-full flex gap-1">
                <Skeleton height={20} width={20} radius="sm" />
                <Skeleton height={18} radius="xl" />
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2" key={index}>
              <img src={option.iconPath} className="w-6 h-6" alt="" />
              <div
                className={`flex items-center ${option.itemIds?.length !== 0 ? "text-gray-700" : "text-gray-300"}`}
                key={index}
              >
                <input
                  id={`time-option-${index}`}
                  type="checkbox"
                  checked={option.checked}
                  disabled={option.itemIds?.length === 0}
                  onChange={() => handleCheck(index)}
                  className={`h-4 w-4 rounded ${option.itemIds?.length !== 0 ? "border-gray-400" : "border-gray-300"}`}
                />
                <label htmlFor={`time-option-${index}`} className="ml-2 text-sm sm:text-base">
                  {option.label} ({option.itemIds?.length})
                </label>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default DepartureTime;
