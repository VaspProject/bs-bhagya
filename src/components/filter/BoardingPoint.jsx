import React, { useState, useEffect } from "react";
import { Checkbox, Skeleton } from "@mantine/core";
import { useSchedule } from "../../context/ScheduleContext";
import { ChevronDown, ChevronUp } from "lucide-react";

const BoardingPoint = ({ loading, isVisible, onToggle }) => {
  const { filteredItems, filterOptions, updateFilterOptions, stages } = useSchedule(); // Use the context
  const [checkedPoints, setCheckedPoints] = useState([]);
  const [filteredStages, setFilteredStages] = useState([]);

  useEffect(() => {
    if (filteredItems && stages) {
      const stageSet = new Set();
      filteredItems.forEach((item) => {
        const boardingStages = item.boarding_stages.split(",");
        boardingStages.forEach((stage) => {
          const [stageId] = stage.split("|");
          stageSet.add(stageId);
        });
      });

      // Map stage IDs to their names using the stages object
      const filteredStagesArray = Array.from(stageSet).map((stageId) => ({
        id: stageId,
        name: stages[stageId] || `Unknown Stage (${stageId})`, // Fallback for unknown stages
      }));

      setFilteredStages(filteredStagesArray);
    }
  }, [filteredItems, stages]);

  const handleCheck = (stageId) => {
    const newCheckedPoints = checkedPoints.includes(stageId)
      ? checkedPoints.filter((id) => id !== stageId) // Uncheck if already checked
      : [...checkedPoints, stageId]; // Check if not already checked

    setCheckedPoints(newCheckedPoints);
    updateFilterOptions({ ...filterOptions, boardingPoints: newCheckedPoints });
  };

  return (
    <div className="bg-[#fff] rounded-lg shadow-md p-4 sm:p-3">
      <div onClick={onToggle} className="flex justify-between items-center cursor-pointer">
        <h3 className="font-semibold text-gray-900 text-sm sm:text-base">
          Boarding Points
        </h3>
        <span>
          {loading ? (
            <Skeleton height={20} circle mr="sm" />
          ) : isVisible ? (
            <ChevronUp className="w-4" />
          ) : (
            <ChevronDown className="w-4" />
          )}
        </span>
      </div>
      {isVisible && (
        <div className="space-y-2 mt-4 sm:mt-3 max-h-64 overflow-x-hidden overflow-y-auto">
          {loading
            ? Array.from({ length: 5 }).map((_, index) => (
                <div className="flex items-center" key={index}>
                  <Skeleton height={20} circle mr="sm" />
                  <div className="w-full flex gap-1">
                    <Skeleton height={20} width={20} radius="sm" />
                    <Skeleton height={18} radius="xl" />
                  </div>
                </div>
              ))
            : filteredStages.map((stage) => (
                <Checkbox
                  key={stage.id}
                  label={stage.name}
                  checked={checkedPoints.includes(stage.id)}
                  onChange={() => handleCheck(stage.id)}
                  className="flex items-center"
                />
              ))}
        </div>
      )}
    </div>
  );
};

export default BoardingPoint;