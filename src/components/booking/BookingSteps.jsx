import React, { useEffect, useState } from "react";
import { useBooking } from "../../context/BookingContext";
import PickupDropping from "./steps/PickupDropping";
import PassengerDetails from "./steps/PassengerDetails";
import { useDisclosure } from "@mantine/hooks";
import { Drawer } from "@mantine/core";
import { ChevronRightIcon } from "lucide-react";

const BookingSteps = () => {
  const { bookingDetails } = useBooking();
  const [opened, { open, close }] = useDisclosure();
  const [confirmedPD, setConfirmedPD] = useState(false);

  useEffect(() => {
    if (
      bookingDetails.pickupPoint &&
      bookingDetails.dropOffPoint &&
      confirmedPD
    ) {
      open();
    } else {
      handleClose();
    }
  }, [bookingDetails, confirmedPD]);

  const handleClose = () => {
    setConfirmedPD(false);
    close();
  }



  return (
    <>
      <div className="min-w-[300px] min-h-[300px] p-4 flex flex-col justify-between items-end border shadow-md rounded-md max-h-[700px] overflow-y-auto">
        <div className="container">
          {bookingDetails && bookingDetails.selectedSeats.length ? (
            <PickupDropping show="boarding" setConfirmedPD={setConfirmedPD} />
          ) : null}
        </div>
      </div>
      <Drawer
        opened={opened}
        onClose={() => {
          setConfirmedPD(false);
          handleClose();
        }}
        closeOnClickOutside={false}
        closeOnEscape={false}
        position="right"
        size={"lg"}
        withCloseButton={false}
      >
        <div className="flex mb-4 p-2 items-center">
          <ChevronRightIcon onClick={handleClose} className="w-12 h-12" />
          <div className="flex-1 flex justify-center">
          <h3 className="text-2xl font-light text-center">Passenger Details</h3>
          </div>
        </div>
        <PassengerDetails />
      </Drawer>
    </>
  );
};

export default BookingSteps;
