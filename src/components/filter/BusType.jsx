import { Skeleton, Checkbox } from "@mantine/core";
import React, { useState, useEffect } from "react";
import { useSchedule } from "../../context/ScheduleContext";


const getIds = (bt, data) => {
  return data
    .filter((itm) => {
      const types = itm.bus_type.split(",").map((type) => type.trim().toLowerCase());
      return types.includes(bt.toLowerCase());
    })
    .map((itm) => itm.id);
};


const BusType = ({ loading }) => {
  const { items, filteredItems, filterOptions, updateFilterOptions } = useSchedule(); // Use the context

  const [busOptions, setBusOptions] = useState([
    {
      id: "ac",
      label: "AC",
      checked: false,
      iconPath: "assets/images/icons/ac.jpeg"
    },
    {
      id: "non-ac",
      label: "Non-AC",
      checked: false,
      iconPath: "assets/images/icons/non-ac.jpeg"
    },
    {
      id: "seater",
      label: "Seater",
      checked: false,
      iconPath: "assets/images/icons/seater.jpeg"
    },
    {
      id: "sleeper",
      label: "Sleeper",
      checked: false,
      iconPath: "assets/images/icons/sleeper.jpeg"
    },
  ]);

  useEffect(() => {
    if (filteredItems) {
      const updatedBusOptions = busOptions.map((opt) => {
        let ids = [];
        if (filterOptions.filtering && filterOptions.filtering?.length > 0 && filterOptions.filtering[0] === 'bustype') {
          ids = getIds(opt.id, items);
        } else {
          ids = getIds(opt.id, filteredItems);
        }
        return { ...opt, itemIds: ids };
      });
      setBusOptions(updatedBusOptions);
    }
  }, [filteredItems, filterOptions]);

  const handleCheck = (index) => {
    const updatedBusOptions = [...busOptions];
    updatedBusOptions[index].checked = !updatedBusOptions[index].checked;
    setBusOptions(updatedBusOptions);

    const selectedTypes = updatedBusOptions
      .filter((opt) => opt.checked)
      .map((opt) => opt.id);

    let fx = [...filterOptions.filtering];

    if (selectedTypes?.length) {
      if (!fx.includes('bustype')) {
        fx.push('bustype');
      }
    } else {
      fx = fx.filter((item) => item !== 'bustype');
    }

    updateFilterOptions({ busTypes: selectedTypes, filtering: fx });
  };


  return (
    <div className="bg-[#fff] rounded-lg shadow-md p-4 sm:p-3">
      <h3 className="font-semibold text-gray-900 text-sm sm:text-base">
        Bus Type
      </h3>
      <div className="space-y-2 mt-4 sm:mt-3">
        {busOptions.map((option, index) => loading ? (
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
            <Checkbox
              label={`${option.label} (${option.itemIds?.length})`}
              checked={option.checked}
              disabled={option.itemIds?.length === 0}
              onChange={() => handleCheck(index)}
              className={`flex items-center ${option.itemIds?.length !== 0 ? 'text-gray-700' : 'text-gray-300'}`}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default BusType;
