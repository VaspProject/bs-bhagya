import React, { useEffect, useState } from "react";
import BookInfo from "./BookInfo";
import { useSchedule } from "../context/ScheduleContext";
import { useBooking } from "../context/BookingContext";
import { Divider, Skeleton } from "@mantine/core";

const Schedules = ({ loading }) => {
  const { filteredItems } = useSchedule();
  const { bookingDetails, clearBooking } = useBooking();


  useEffect(() => {
    clearBooking();
  }, [filteredItems]);

  if (loading) {
    return (
      <div className="flex gap-4 flex-col p-4">
        <div className="my-4 flex justify-between">
          <Skeleton height={10} width={100} mr="sm" />
          <div className="flex gap-2">
            <Skeleton height={10} width={60} mr="sm" />
            <Skeleton height={5} width={70} mr="sm" />
            <Skeleton height={5} width={70} mr="sm" />
            <Skeleton height={5} width={70} mr="sm" />
          </div>
          <div className="flex gap-2">
            <Skeleton height={5} width={50} mr="sm" />
            <Skeleton height={5} width={150} mr="sm" />
          </div>
        </div>
        {[1, 2, 3, 4].map((x) => {
          return (
            <div key={x} className="w-full border border-slate-100 p-4 rounded-md">
              <div className="flex justify-between items-center">
                <div className="flex flex-col gap-2">
                  <Skeleton height={10} width={200} mr="sm" />
                  <Skeleton height={5} width={200} mr="sm" />
                  <Skeleton height={5} width={100} mr="sm" />
                  <div className="flex gap-4">
                    <Skeleton height={20} circle mr="sm" />
                    <Skeleton height={20} circle mr="sm" />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Skeleton height={10} width={70} mr="sm" />
                  <Skeleton height={10} width={70} mr="sm" />
                  <Skeleton height={10} width={70} mr="sm" />
                </div>
                <div className="flex gap-2">
                  <Skeleton height={10} width={100} mr="sm" />
                  <Skeleton height={10} width={100} mr="sm" />
                </div>
              </div>
              <Divider my="sm" />
              <div className="flex justify-end items-center gap-3">
                <Skeleton height={5} width={100} mr="sm" />
                <Skeleton height={5} width={100} mr="sm" />
                <Skeleton height={20} width={100} mr="sm" />
              </div>
            </div>
          )
        })}
      </div>
    );
  } else if (filteredItems) {
    return (
      <div className="flex gap-2 flex-col">
        {filteredItems.map((sch) => {
          if (bookingDetails.schedule && bookingDetails.schedule.id != sch.id) {
            return null;
          }
          return <BookInfo loading={loading} key={sch.id} data={sch} />
        })}

        {bookingDetails.schedule ? (
          <div className="w-full justify-center flex py-2">
            <button onClick={() => clearBooking()}>Show All {filteredItems.length} items</button>
          </div>
        ) : null}

      </div>
    );
  } else {
    return (
      <>
        <div className="w-full flex gap-2 flex-col">
          <div className="w-full flex justify-center py-16 px-8">
            <span className="w-full border text-center py-2 border-red-200 bg-red-100 text-red-400 rounded-md">
              Sorry, No bus found!
            </span>
          </div>
        </div>
      </>
    );
  }
};

export default Schedules;
