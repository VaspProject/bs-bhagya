import React, { useState } from "react";
import ArrivalTime from "./filter/ArrivalTime";
import DepartureTime from "./filter/DepartureTime";
import BusType from "./filter/BusType";
import PriceRange from "./filter/PriceRange";
import BusOperators from "./filter/BusOperators";
import BoardingPoint from "./filter/BoardingPoint";
import DroppingPoint from "./filter/DroppingPoint";

const SideBar = ({ items=[], allItems=[], loading }) => {

  const [isOperatorVisible, setIsOperatorVisible] = useState(false);
  const [isBoardingVisible, setIsBoardingVisible] = useState(false);
  const [isDroppingVisible, setIsDroppingVisible] = useState(false);

  const toggleOperatorSection = () => {
    setIsOperatorVisible(!isOperatorVisible);
  };

  const toggleBoardingSection = () => {
    setIsBoardingVisible(!isBoardingVisible);
  };

  const toggleDroppingSection = () => {
    setIsDroppingVisible(!isDroppingVisible);
  };


  return (
    <div className="space-y-6 sm:space-y-4">
      <DepartureTime loading={loading} />
      <ArrivalTime loading={loading} />
      
      <BusType loading={loading} />
      
      <PriceRange loading={loading} />
      
      <BusOperators
        isVisible={isOperatorVisible}
        onToggle={toggleOperatorSection}
        loading={loading}
      />

      {/* Boarding Point Filter Block */}
      <BoardingPoint
        isVisible={isBoardingVisible}
        onToggle={toggleBoardingSection}
        loading={loading}
      />

      {/* Dropping Point Filter Block */}
      <DroppingPoint
        isVisible={isDroppingVisible}
        onToggle={toggleDroppingSection}
        loading={loading}
      />
    </div>
  );
};

export default SideBar;
