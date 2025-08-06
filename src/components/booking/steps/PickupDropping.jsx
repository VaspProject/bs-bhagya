import React, { useEffect, useState, useCallback } from "react";
import { useBooking } from "../../../context/BookingContext";
import {
	CheckIcon,
	Radio,
	Tabs,
	Button,
	Group,
	Box,
	Text,
	Stack,
} from "@mantine/core";

const parseStages = (stages) => {
	if (!stages) return [];
	return stages
		.split("~")
		.map((stage) => {
			const [stageId, time, point, address, contacts, busStop] =
				stage.split("|");
			if (!point && !address) return null;
			return {
				id: stageId,
				point: point,
				address: address,
				busStop: busStop,
				time: time,
				contacts: contacts,
			};
		})
		.filter(Boolean);
};

const PickupDropping = ({ setConfirmedPD }) => {
	const { bookingDetails, setBookingDetails } = useBooking();
	const [activeTab, setActiveTab] = useState("boarding");
	const [pickups, setPickups] = useState([]);
	const [dropoffs, setDropoffs] = useState([]);
	const [selectedPoints, setSelectedPoints] = useState({
		pick: "",
		drop: "",
	});

	const bs = bookingDetails.schedule?.bus_layout?.boarding_stages;
	const ds = bookingDetails.schedule?.bus_layout?.dropoff_stages;

	useEffect(() => {
		setPickups(parseStages(bs));
		setDropoffs(parseStages(ds));
	}, [bs, ds]);

	const handleCheckPickup = useCallback((id) => {
		setSelectedPoints((prev) => ({
			...prev,
			pick: id,
		}));
		setActiveTab("dropoff");
	}, []);

	const handleCheckDropoff = useCallback((id) => {
		setSelectedPoints((prev) => ({
			...prev,
			drop: id,
		}));
	}, []);

	const handleConfirm = () => {
		setBookingDetails((prev) => ({
			...prev,
			pickupPoint: selectedPoints.pick,
			dropOffPoint: selectedPoints.drop,
		}));
		setConfirmedPD(true);
	};

	const renderPointDetails = (point) => (
		<Box>
			<div className="flex justify-start items-start gap-3">
				<Radio
					icon={CheckIcon}
					value={point.id}
					checked={
						(activeTab === "boarding" && selectedPoints.pick === point.id) ||
						(activeTab === "dropoff" && selectedPoints.drop === point.id)
					}
					onChange={() =>
						activeTab === "boarding"
							? handleCheckPickup(point.id)
							: handleCheckDropoff(point.id)
					}
					aria-label={`Select ${point.point}`}
				/>
				<Text fw={500} size="base" c="dimmed">
					{point.time}
				</Text>
				<div className="block gap-5">
					<Text fw={500}>{point.point}</Text>
					<Text size="sm" c="dimmed">
						{point.address}
					</Text>
				</div>
			</div>
		</Box>
	);

	if (selectedPoints.pick && selectedPoints.drop) {
		const pickup = pickups.find((point) => point.id === selectedPoints.pick);
		const dropoff = dropoffs.find((point) => point.id === selectedPoints.drop);

		const selectedSeats = bookingDetails.selectedSeats;

		const fare = bookingDetails.selectedSeats.reduce((a, c) => {
			a.price += parseFloat(c.price) || 0;
			a.gst += parseFloat(c.gst) || 0;
			return a;
		}, {
			price: 0,
			gst: 0
		});

		return (
			<Box
				style={{
					backgroundColor: "#f9f9f9",
					borderRadius: "8px",
					maxWidth: "400px",
					margin: "auto",
				}}
			>
				<Stack spacing="lg">
					<Box
						style={{
							padding: "15px",
							backgroundColor: "#ffffff",
							borderRadius: "8px",
							position: "relative",
							boxShadow: "0 2px 6px rgba(0, 0, 0, 0.1)",
						}}
					>
						<Group position="apart" style={{ justifyContent: "space-between" }}>
							<Text fw={700}>Boarding & Dropping</Text>
							<Text
								size="sm"
								color="blue"
								style={{ cursor: "pointer", fontWeight: "bold" }}
								onClick={() => setSelectedPoints({ pick: "", drop: "" })}
							>
								CHANGE
							</Text>
						</Group>

						<Box mt="md" style={{ display: "flex", alignItems: "flex-start" }}>
							<Box
								style={{
									width: "12px",
									height: "12px",
									borderRadius: "50%",
									backgroundColor: "rgb(167, 161, 161)",
									marginRight: "10px",
									marginTop: "8px",
									position: "relative",
									zIndex: 1,
								}}
							/>
							<Box
								style={{
									flex: 1,
									display: "flex",
									justifyContent: "space-between",
								}}
							>
								<Text fw={500}>{pickup?.point}</Text>
								<Text fw={700}>{pickup?.time}</Text>
							</Box>
						</Box>

						<Box
							style={{
								position: "absolute",
								left: "20px",
								top: "67px",
								bottom: "68px",
								borderLeft: "2px solid rgb(167, 161, 161)",
								zIndex: 0,
							}}
						/>

						<Box mb="md" style={{ display: "flex", alignItems: "flex-start" }}>
							<Box
								style={{
									width: "12px",
									height: "12px",
									borderRadius: "50%",
									backgroundColor: "rgb(167, 161, 161)",
									marginRight: "10px",
									marginTop: "8px",
									position: "relative",
									zIndex: 1,
								}}
							/>
							<Box
								style={{
									flex: 1,
									display: "flex",
									justifyContent: "space-between",
								}}
							>
								<Text fw={500}>{dropoff?.point}</Text>
								<Text
									fw={700}
									className={`${dropoff?.isToday ? "text-red-700" : "black"}`}
								>
									{dropoff?.time}
								</Text>
							</Box>
						</Box>
					</Box>

					{selectedSeats && (
						<Box
							style={{
								padding: "15px",
								backgroundColor: "#ffffff",
								borderRadius: "8px",
								boxShadow: "0 2px 6px rgba(0, 0, 0, 0.1)",
							}}
						>
							<Group position="apart">
								<Text fw={700}>
									Seat No{selectedSeats.length > 1 ? "s" : ""}.
								</Text>
								<Text>
									{selectedSeats.map((st, i) => (
										<span className="mr-2" key={i}>
											{st.number}
											{i + 1 < selectedSeats.length && ","}
										</span>
									))}
								</Text>
							</Group>
						</Box>
					)}

					{fare && (
						<Box
							style={{
								padding: "15px",
								backgroundColor: "#ffffff",
								borderRadius: "8px",
								boxShadow: "0 2px 6px rgba(0, 0, 0, 0.1)",
							}}
						>
							<Text fw={700}>Fare Details</Text>
							<Group position="apart">
								<Text>{`₹ ${fare.price}`}</Text>
								<span className="text-gray-700 text-xs">
									(Excluding GST amount)
								</span>
							</Group>
						</Box>
					)}

					<Button
						onClick={handleConfirm}
						style={{
							backgroundColor: "#d32f2f",
							color: "#ffffff",
							padding: "12px",
							width: "100%",
							fontWeight: "bold",
							borderRadius: "4px",
						}}
					>
						PROCEED TO BOOK
					</Button>
				</Stack>
			</Box>
		);
	}

	return (
		<Tabs value={activeTab} onChange={setActiveTab}>
			<Tabs.List>
				<Tabs.Tab value="boarding">Boarding Point</Tabs.Tab>
				<Tabs.Tab value="dropoff" disabled={!selectedPoints.pick}>
					Dropping Point
				</Tabs.Tab>
			</Tabs.List>

			<div className="max-h-[400px] overflow-y-auto">
				<Tabs.Panel value="boarding">
					<Stack spacing="sm" mt="md">
						{pickups.map((pu, i) => (
							<Box key={i}>{renderPointDetails(pu)}</Box>
						))}
					</Stack>
				</Tabs.Panel>

				<Tabs.Panel value="dropoff">
					<Stack spacing="sm" mt="md">
						{dropoffs.map((dr, i) => (
							<Box key={i}>{renderPointDetails(dr)}</Box>
						))}
					</Stack>
				</Tabs.Panel>
			</div>
		</Tabs>
	);
};

export default PickupDropping;
