import React, { useState } from "react";

const SleeperSeat = ({
  seatNumber,
  isAvailable,
  isLadies = false,
  isGents = false,
  isLast,
  isSelected,
  indicated,
  onClick,
  title,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const seatClass = `${isAvailable ? isSelected ? 'bg-red-900 opacity-100 cursor-pointer' : 'bg-white opacity-100 cursor-pointer' : 'bg-gray-300 opacity-40  cursor-not-allowed'}`;

  return (
    <div className={`relative w-6 h-6`}>
      <div
        className="absolute left-0 top-0 bottom-0 flex items-center justify-center"
        onClick={onClick}
        onContextMenu={(e) => {
            e.preventDefault();
            console.log({isAvailable, isLadies, isLast, isGents});
        }}
        >
        {indicated ? (
          <div className="absolute left-1 -top-1 text-xl">•</div>
        ) : ''}
        {isSelected && (
          <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[8px] font-bold text-yellow-400  z-20 ${isLast ? '-rotate-90' : ''}`}>
            {seatNumber}
          </div>
        )}
        <svg
          className={`${seatClass} rounded-md ${isLast ? '-rotate-90' : ''}`}

          version="1.0"
          viewBox="0 0 200 200"
          xmlns="http://www.w3.org/2000/svg"
          width="35px"
          height="25px"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <g
            transform="translate(-32 180) scale(.1 -.1)"
            fill={isLadies ? "#ad157d" : isGents ? "#2782cc" : "#747a80"}
            stroke={isLadies ? "#ad157d" : isGents ? "#2782cc" : "#747a80"}
            strokeWidth="10"
          >
            <path
              className={""}
              d="M125 1591 c-16 -10 -39 -28 -50 -41 -20 -22 -20 -38 -23 -719 -2
  -681 -2 -697 18 -729 11 -18 34 -41 52 -52 32 -20 53 -20 1253 -20 1200 0
  1221 0 1253 20 18 11 41 34 52 52 19 32 20 52 20 718 0 666 -1 686 -20 718
  -11 18 -34 41 -52 52 -32 20 -53 20 -1253 20 -1170 0 -1221 -1 -1250 -19z
  m2492 -64 l28 -27 0 -680 0 -680 -28 -27 -27 -28 -1215 0 -1215 0 -27 28 -28
  27 0 679 c0 665 0 679 20 701 11 12 29 26 40 31 11 4 561 7 1222 6 l1203 -2
  27 -28z"
            />
            <path
              className={""}
              d="M2210 1429 c-32 -13 -78 -56 -96 -91 -21 -40 -21 -996 0 -1036 36
  -69 103 -102 208 -102 95 0 137 13 175 52 64 66 63 60 63 572 l0 464 -28 53
  c-40 77 -87 99 -206 98 -50 0 -102 -5 -116 -10z m233 -64 c58 -37 57 -32 57
  -548 l0 -474 -23 -34 c-31 -46 -82 -62 -175 -56 -69 4 -76 7 -110 41 l-37 36
  0 489 0 489 25 27 c40 44 77 56 160 52 51 -2 84 -9 103 -22z"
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

export default SleeperSeat;
