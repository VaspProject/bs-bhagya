import React, { useEffect, useState } from "react";
import MasterLayout from "../layouts/MasterLayout";
import HomeSearch from "../components/navs/HomeSearch";
import OffBanner from "../components/OffBanner";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import SideBar from "../components/SideBar";
import Schedules from "../components/Schedules";
import Sort from "../components/filter/Sort";
import DateFilter from "../components/filter/DateFilter";
import useQueryParam from "../config/hooks/useQueryParam";
import dayjs from "dayjs";
import { formatItems, getData } from "../config/api/utilities";
import { Skeleton } from "@mantine/core";
import ResetFilter from "../components/filter/ResetFilter";
import { useSchedule } from "../context/ScheduleContext";



const BusList = () => {
  const { setItems, filteredItems, setFilteredItems, setSeatIdentifiers, stages, setStages } = useSchedule();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const originId = useQueryParam("origin_id");
  const destinationId = useQueryParam("dest_id");
  const travelDate = useQueryParam("travel_date");

  useEffect(() => {
    if (originId && destinationId && travelDate) {
      const fetchSchedules = async () => {
        setLoading(true);
        setError(null);
        try {
          const formattedTravelDate = dayjs(travelDate).format("YYYY-MM-DD");
          const data = await getData(`schedules/${originId}/${destinationId}/${formattedTravelDate}`);
          const formattedItems = formatItems(data.result);
          setStages(data.stage_names);
          setItems(formattedItems);
        } catch (error) {
          console.error("Error fetching schedules:", error);
          setError("Failed to fetch schedules.");
        } finally {
          setLoading(false);
        }
      };
      fetchSchedules();

      const getMastersData = async () => {
        const masterInfo = await getData(`masters`);
        if (masterInfo.result) setSeatIdentifiers(masterInfo.result.seat_layout_identifiers);
      }
      getMastersData();

    }
  }, [originId, destinationId, travelDate]);


  return (
    <MasterLayout>
      <section className="bg-gradient-to-br from-blue-200 to-green-300 py-6 md:mb-6">
        <HomeSearch />
      </section>

      <section className="p-3 md:px-8 w-full">
        <div className="grid grid-cols-5 gap-2">
          <div className="col-span-1 sticky top-10">
            <SideBar loading={loading} />
          </div>
          <div className="col-span-4">
            <div className="flex flex-col gap-2">
              <OffBanner />
              {loading ? (
                <div className="flex gap-1">
                  <Skeleton height={20} circle mr="sm" />
                  {[0, 1, 2, 3, 4, 5, 6].map((x) => (
                    <Skeleton height={20} mr="sm" key={x} />
                  ))}
                  <Skeleton height={20} circle mr="sm" />
                </div>
              ) : (
                <DateFilter items={filteredItems} setItems={setItems} />
              )}

              <hr className="mx-2 shadow-md" />

              <ResetFilter />

              {loading ? (
                <div className="flex justify-between">
                  <div className="flex gap-1">
                    <Skeleton height={20} mr="sm" />
                  </div>
                  <div className="flex gap-1">
                    <Skeleton height={20} />
                    <Skeleton height={20} />
                    <Skeleton height={20} />
                    <Skeleton height={20} />
                    <Skeleton height={20} />
                  </div>
                  <div className="flex gap-1">
                    <Skeleton height={20} />
                    <Skeleton height={20} />
                  </div>
                </div>
              ) : <Sort items={filteredItems} setItems={setFilteredItems} />}

              <Schedules loading={loading} error={error} />

            </div>
          </div>
        </div>
      </section>
    </MasterLayout>
  );
};

export default BusList;
