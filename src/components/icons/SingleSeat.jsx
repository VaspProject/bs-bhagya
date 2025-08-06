import React, { useState } from "react";

const SingleSeat = ({
  seatNumber,
  isAvailable,
  isLadies = false,
  isGents = false,
  isSelected,
  indicated,
  onClick,
  title,
  className = '',
  width = '25px',
  height = '25px'
}) => {
  const [isHovered, setIsHovered] = useState(false);

  // const seatClass = isAvailable ? isSelected ? "bg-gray-300" : "bg-transperent" : "bg-red-300";
  const seatClass = `${isAvailable ? isSelected ? 'bg-red-900 opacity-100 cursor-pointer' : 'bg-white opacity-100 cursor-pointer' : 'bg-gray-300 opacity-40  cursor-not-allowed'}`;



  return (
    <div className={`relative w-6 h-6`}>
      <div className="absolute left-0 top-0 bottom-0 flex items-center justify-center" onClick={onClick}>
        {isSelected && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[8px] font-bold text-yellow-300">
            {title.split(" ")[2]}
          </div>
        )}
        {indicated ? (
          <div className="absolute left-2 -top-1 text-xl">•</div>
        ) : ''}
        <svg
          className={`${className} ${seatClass} rounded-md g`}
          width={width}
          height={height}
          version="1.0"
          viewBox="0 0 512 512"
          xmlns="http://www.w3.org/2000/svg"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <g
            transform="translate(0 512) scale(.1 -.1)"
            fill={isLadies ? "#ad157d" : isGents ? "#2782cc" : "#747a80"}
            stroke={"none"}
            strokeWidth="10"
          >
            <path
              className={className}
              d="m1800 4806c-143-31-264-134-315-268l-17-47-467-3-466-4-60-24c-82-33-164-115-193-193l-22-58v-1649c0-1514 1-1653 17-1692 38-98 121-178 218-209 29-9 168-14 508-16 441-4 467-5 467-22 0-10 16-50 35-88 43-87 112-153 203-196l67-32 1174-3c1282-3 1237-4 1338 55 68 40 139 116 169 182 25 55 30 59 67 64 63 9 167 66 221 121 27 28 63 80 80 116l31 65 3 1610c2 1447 1 1615-14 1665-40 139-161 254-307 291-41 10-47 15-62 57-38 101-97 174-186 227-108 66-72 65-1314 64-829-1-1134-4-1175-13zm2363-150c63-23 117-67 148-121 32-56 35-65 17-65-25 0-123-51-164-85-54-44-107-125-130-197l-18-58h-1096-1097l-61 31c-40 20-72 44-92 72-85 116-76 252 24 352 90 90-11 83 1286 84 939 0 1152-2 1183-13zm393-345c53-24 110-82 137-140l22-46v-1585-1585l-24-49c-71-144-233-201-374-133-60 30-95 65-130 131l-22 41v1595 1595l27 51c70 132 226 186 364 125zm-3086-4c0-12 15-54 34-92 59-124 172-208 311-234 40-7 404-11 1122-11h1063v-1420-1420h-1093c-1188 0-1137 2-1240-55-84-48-172-163-192-253l-7-33-461 3c-506 3-490 1-548 65-58 62-54-53-57 1673-2 1122 1 1611 9 1648 13 62 48 108 104 133 37 17 75 19 498 19h457v-23zm2555-3387c15-75 58-151 120-209 51-48 140-101 170-101 27 0 16-21-42-79-99-99-7-92-1323-89l-1135 3-45 24c-87 45-141 119-155 213-16 105 54 225 160 274l50 24 1094-3 1094-2 12-55z"
            />
          </g>
        </svg>

        {(isHovered && isAvailable) && (
          <div className="relative">
            <div
              className="absolute bottom-full mb-[18px] ml-[-15px] p-2 bg-red-700 text-gray-100 font-semibold text-xs rounded-md whitespace-nowrap z-10 w-max max-w-xs"
              style={{
                left: "50%",
                transform: "translateX(-50%)",
              }}
            >
              {title}
              <div
                className="absolute left-1/2 top-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-red-700"
                style={{
                  transform: "translateX(-50%)",
                }}
              ></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SingleSeat;
