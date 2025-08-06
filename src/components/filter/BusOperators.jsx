import React, { useState, useEffect } from "react";
import { Checkbox, Skeleton } from "@mantine/core"; // Import Mantine Checkbox
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useSchedule } from "../../context/ScheduleContext";

const BusOperators = ({ loading, isVisible, onToggle }) => {
  const {items, filterOptions, updateFilterOptions } = useSchedule(); // Use the context
  const [operatorOptions, setOperatorOptions] = useState([]);

  useEffect(() => {
    if (items) {
      const operators = [...new Set(items.map((item) => item.operator_service_name))];
      setOperatorOptions(operators.map((op) => ({ name: op, checked: filterOptions.operators.includes(op) })));
    }
    
  }, [items, filterOptions]);

  const handleCheck = (index) => {
    const updatedOperators = [...operatorOptions];
    updatedOperators[index].checked = !updatedOperators[index].checked;
    setOperatorOptions(updatedOperators);

    const selectedOperators = updatedOperators
      .filter((op) => op.checked)
      .map((op) => op.name);

    let fx = [...filterOptions.filtering];
    if (selectedOperators.length > 0) {
      if (!fx.includes('operators')) {
        fx.push('operators');
      }
    } else {
      fx = fx.filter((item) => item !== 'operators');
    }

    updateFilterOptions({ operators: selectedOperators, filtering: fx });
  };

  return (
    <div className="bg-[#fff] rounded-lg shadow-md p-4 sm:p-3">
      <div onClick={onToggle} className="flex justify-between items-center">
        <h3 className="font-semibold text-gray-900 text-sm sm:text-base">
          Bus Operators
        </h3>
        <span>
          {loading ? <Skeleton height={20} circle mr="sm" /> : isVisible ?
            <ChevronUp className="w-4" />
            :
            <ChevronDown className="w-4" />
          }
        </span>
      </div>
      {isVisible ?
        <div className="space-y-2 mt-4 sm:mt-3 max-h-64 overflow-x-hidden overflow-y-auto">
          {operatorOptions.map((option, index) => loading ? (
            <div className="flex items-center" key={index}>
              <Skeleton height={20} circle mr="sm" />
              <div className="w-full flex gap-1">
                <Skeleton height={20} width={20} radius="sm" />
                <Skeleton height={18} radius="xl" />
              </div>
            </div>
          ) : (
            <Checkbox
              key={index}
              label={option.name}
              checked={option.checked}
              onChange={() => handleCheck(index)}
              className="flex items-center"
            />
          ))}
        </div>
        : null}
    </div>
  );
};

export default BusOperators;
