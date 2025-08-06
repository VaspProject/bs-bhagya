
import React, { useEffect, useState } from "react";


const Amenities = (props) => {
  const { items ,iconSet} = props;

  return (
    <div
      className={`expandable-section mt-4 p-4 border-t-2 border-t-gray-300 bg-gray-50 `}
    >
      <div className="flex flex-wrap items-center mb-4 gap-4">
        {items.length > 0
          ? items.map((item, i) => {
              const icon = iconSet.find((icon) => icon.name === item);
              return (
                <div
                  key={i}
                  className="flex flex-row items-center w-1/2 sm:w-1/4 md:w-1/6"
                >
                  <img
                    src={icon ? icon.image : "assets/images/icons/amenities/default.svg"}
                    alt={icon ? icon.name : "Default Icon"}
                    className="w-6 h-6 mr-1 cursor-pointer"
                  />
                  <p className="text-gray-600 p-2 text-xs font-bold">{item}</p>
                </div>
              );
            })
          : "No Amenities Available!"}
      </div>
    </div>
  );
};

export default Amenities;
