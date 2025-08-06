import React, { useEffect, useMemo, useState } from "react";
import Steereing from "../icons/Steereing";
import SeatItem from "./SeatItem";


const BusLayout = ({ loading = true, schedule = null, avail = null }) => {

	const [checkedPrice, setCheckedPrice] = useState(null);

	const seatTypeMapping = {
		BJ: "saloncama",
		BLACK: "black",
		BT: "semiCama",
		BU: "camaSuite",

		CA: "Ejecutivo",
		CAMA: "saloncama",
		CAMAVIP: "camavip",
		CLASICO: "clasico",
		CO: "comunCon",

		COMPARTIDO: "compartido",
		COMUN: "comun",
		COMUNCONAIRE: "comunConAire",
		CamaEjecutivo: "camaEjecutivo",
		CamaSuite: "camaSuite",

		EC: "economyClass",
		EJ: "salonCama",
		EJECUTIVO: "Ejecutivo",
		EX: "cama",
		EXCLUSIVO: "exclusivo",

		LS: "semiCama",
		NA: "unReservableSeat",
		NPB: "noPushBack",
		PREMIUM: "premium",
		PREMIUMPROMO: "premiumPromo",

		PULLMAN: "pullman",
		SALON: "salon",
		SALONCAMA: "saloncama",
		SALONCAMAPROMO: "salonCamaPromo",
		SALONMIXTO: "salonmixto",
		SC: "semiCama",
		SCA: "sca",

		SEMICAMA: "semiCama",
		SEMIEXCLUSIVO: "semiexclusivo",
		SEMICAMAPROMO: "semicamaPromo",
		SJ: "semiCama",

		SP: "sp",
		SU: "camaSuite",
		SUITECAMA: "suitecama",
		SX: "sx",

		WLB: "windowLowerBerth",
		WSL: "windowSingleLower",
		WSS: "windowSemiSleeper",
		WST: "windowSeater",
		WSU: "windowSingleUpper",
		WUB: "windowUpperBerth",
		XP: "cama",

		DUB: "doubbleupperBerth",
		DLB: "doubblelowerBerth",
		SLB: "sidelowerBerth",
		SUB: "singleupperBerth",
		UB: "upperBerth",
		LB: "lowerBerth",
		DB: "doubleSeat",
		SS: "semiSleeper",
		SS_AC: "semiSleeper",
		ST: "seater",
		SST: "singleSeat",
		BS: "backSeat",
		PB: "pushBack",
		SL: "sleeper",

		".BR": "Break",
		".DR_IMG": "Driver Image",
		// ".GY": "Gangway",
		".ST_IMG": "Strairs Image",
		".WR_IMG": "Wash Room Image",

		GY: "gangway",
		DOOR: "door",
		STAIRS: "stairs",
		WR: "washroom",
	};

	const availablePrices = useMemo(() => {
		if (!avail?.fare_str) return [];
		const parts = avail.fare_str.split(",");
		const prices = new Set(parts.map(part => {
			const [_, price] = part.split(":");
			return parseFloat(price);
		}));
		return Array.from(prices);
	}, [avail]);

	const ladiesSeats = useMemo(() => {
		if (!avail?.ladies_seats) return [];
		return avail.ladies_seats.split(",");
	}, [avail]);

	const gentsSeats = useMemo(() => {
		if (!avail?.gents_seats) return [];
		return avail.gents_seats.split(",");
	}, [avail]);

	const lastSeats = useMemo(() => {
		if (!schedule?.bus_layout.last_seats) return [];
		return schedule.bus_layout.last_seats.split(",");
	}, [schedule]);

	const parseCoachDetails = (details, berth) => {
		const lb = ["SLB", "DLB", "LB", "SS", "ST", "GY", ".GY", "PB", "NPB", "BS", "SST", "SS_AC"];
		const ub = ["SL", "SUB", "DUB", "UB", "GY", ".GY"];


		return details.split(",").map(row => {
			const seats = row.split("-");
			const result_seats = seats.map((col, i) => {
				const [number, type] = col.split("|") || ["", ""];
				if (berth === 'lb') {
					if (lb.some(t => col.includes(t))) {
						const identifier = seatTypeMapping[type];
						return { number, type, identifier };
					} else {
						return { number: '', type: '', identifier: '' };
					}
				} else if (berth === 'ub') {
					if (ub.some(t => col.includes(t))) {
						const identifier = seatTypeMapping[type];
						return { number, type, identifier };
					} else {
						return { number: '', type: '', identifier: '' };
					}
				}
			});

			const removeOuterGangways = (seatRow) => {
				let start = 0;
				let end = seatRow.length - 1;
				while (start < seatRow.length && (seatRow[start].type == '.GY' || seatRow[start].type == '')) {
					start++;
				}
				while (end > start && (seatRow[end].type == '.GY' || seatRow[end].type == '')) {
					end--;
				}
				return seatRow.slice(start, end + 1);
			};

			return removeOuterGangways(result_seats);
		});

	};


	const lowerBerthrows = useMemo(() => {
		if (!schedule?.bus_layout?.coach_details) return [];
		return parseCoachDetails(schedule.bus_layout.coach_details, 'lb').map((row) =>
			row.filter((seat, i) => {
				return ["SLB", "DLB", "LB", "SS", "ST", "GY", ".GY", "PB", "NPB", "BS", "SST", "SS_AC"].includes(seat.type);
			})
		);
	}, [schedule]);

	const upperBerthrows = useMemo(() => {
		if (!schedule?.bus_layout?.coach_details) return [];

		const sseat = parseCoachDetails(schedule.bus_layout.coach_details, 'ub')
			.map((row) =>
				row.filter((seat) => ["SL", "SUB", "DUB", "UB"].includes(seat.type))
			)
			.filter((row) => row.length > 0);

		if (sseat.length < 1) return [];

		return parseCoachDetails(schedule.bus_layout.coach_details, 'ub').map((row) =>
			row.filter((seat, i) => {
				return ["SL", "SUB", "DUB", "UB", "GY", ".GY"].includes(seat.type);
			})
		);
	}, [schedule]);

	const availableSeats = useMemo(() => {
		if (!avail?.available) return {};

		let availableGST = avail.available_gst.split(",").reduce((acc, seat) => {
			const [code, gst] = seat.split("|");
			acc[code] = { gst: parseFloat(gst) };
			return acc;
		}, {});

		return avail.available.split(",").reduce((acc, seat) => {
			const [code, price] = seat.split("|");
			acc[code] = {
				price: parseFloat(price),
				gst: availableGST[code]?.gst || 0,
				total: parseFloat(price) + (availableGST[code]?.gst || 0)
			};
			return acc;
		}, {});
	}, [avail]);


	return (
		<div className="bg-gray-50">
			{availablePrices && availablePrices.length > 1 ?
				<div className="text-sm">
					<div className="w-full flex justify-center items-center gap-3 my-4 flex-wrap">
						<span className="font-semibold">Seat Price</span>
						<span
							onClick={() => setCheckedPrice(null)}
							className={`py-1 px-4 shadow-sm cursor-pointer ${checkedPrice ? 'bg-white text-slate-700' : 'bg-slate-700 text-white'}`}
						>
							All
						</span>
						{availablePrices.map((pr, i) => (
							<span
								onClick={() => setCheckedPrice(pr)}
								className={`py-1 px-4 shadow-sm cursor-pointer ${(!checkedPrice || checkedPrice != pr) ? 'bg-white text-slate-700' : 'bg-slate-700 text-white'}`}
								key={i}
							>
								₹ {pr.toFixed(2)}
							</span>
						))}
					</div>
				</div>
				: null}
			{upperBerthrows.length > 0 ? (
				<span className="text-lg font-semibold text-gray-600 pb-2">
					Lower Berth
				</span>
			) : (
				""
			)}

			{/* layout 1 */}
			<div className="w-min flex flex-row border shadow-md border-red-800/20 rounded-lg p-4 gap-1 mt-2 mb-6">
				<div className="flex justify-start items-start pr-2 border-r-4 border-gray-500">
					<Steereing className="w-7 h-7" />
				</div>
				{lowerBerthrows.map((row, rowIndex) => (
					<div key={`row-${rowIndex}`} className={`flex flex-col gap-1 ${row.length ? '' : 'px-1'}`}>

						{[...row].reverse().map((seat, colIndex) => {
							const seatData = availableSeats[seat.number] || {};

							let isLadies = ladiesSeats.some(
								(ls) => ls.toString() === seat.number.toString()
							);
							let isGents = gentsSeats.some(
								(gs) => gs.toString() === seat.number.toString()
							);
							let isLast = lastSeats.some(
								(lst) => lst.toString() == seat.number.toString()
							);
							const isAvailable =
								seat.type === ".GY"
									? true
									: !!availableSeats[seat.number];

							if (seat.type) {
								return (
									<SeatItem
										key={`seat-${rowIndex}-${colIndex}`}
										number={seat.number}
										type={seat.type}
										price={seatData.price}
										gst={seatData.gst}
										identifier={seat.identifier}
										isAvailable={isAvailable}
										isLadies={isLadies}
										isGents={isGents}
										isLast={isLast}
										indicated={checkedPrice && seatData.price?.toFixed(2) == checkedPrice?.toFixed(2)}
									/>
								);
							} else {
								return "";
							}
						})}
					</div>
				))}
			</div>

			{upperBerthrows.length > 0 ? (
				<>
					{upperBerthrows.length > 0 ? (
						<span className="text-lg font-semibold text-gray-600 pb-2">
							Upper Berth
						</span>
					) : (
						""
					)}
					<div className="flex w-min flex-row border shadow-md border-red-800/20 rounded-lg p-4 gap-1 my-2">
						<div className="flex justify-start items-start pr-2 border-r-4 border-gray-500">
							<span className="w-7 h-7"></span>
						</div>
						{upperBerthrows.map((row, rowIndex) => (
							<div key={`row-${rowIndex}`} className={`flex flex-col gap-1 ${row.length ? '' : 'px-1'}`}>
								{[...row].reverse().map((seat, colIndex) => {
									const seatData = availableSeats[seat.number] || {};
									const isAvailable =
										seat.identifier === "gangway"
											? true
											: !!availableSeats[seat.number];
									if (seat.type) {
										let isLadies = ladiesSeats.some(
											(ls) => ls.toString() === seat.number.toString()
										);
										let isGents = gentsSeats.some(
											(gs) => gs.toString() === seat.number.toString()
										);
										let isLast = lastSeats.some(
											(lst) => lst.toString() == seat.number.toString()
										);
										return (
											<SeatItem
												key={`seat-${rowIndex}-${colIndex}`}
												number={seat.number}
												type={seat.type}
												price={seatData.price}
												gst={seatData.gst}
												identifier={seat.identifier}
												isAvailable={isAvailable}
												isLadies={isLadies}
												isGents={isGents}
												isLast={isLast}
												indicated={checkedPrice && seatData.price?.toFixed(2) == checkedPrice?.toFixed(2)}
											/>
										);
									} else {
										return "";
									}
								})}
							</div>
						))}
					</div>
				</>
			) : (
				""
			)}
		</div>
	);
};

export default BusLayout;
