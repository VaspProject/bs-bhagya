import React from "react";

const Steereing = ({ className, height = "30px", width = "30px" }) => {
  return (
    <div className={className} width={width} height={height}>
      <img src="assets/images/icons/steering.svg" alt="steering" className="rotate-180" />
    </div>
  );
};

export default Steereing;
