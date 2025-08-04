"use client";
import React, { useEffect, useState } from "react";
import HeaderSection from "./components/HeaderSection";
import { DayValue } from "react-modern-calendar-datepicker";
import CardSection from "@/app/dashboard/components/CardSection";
import { format, toDate } from "date-fns";
import RecentHealthCheckups from "./components/RecentHealthCheckups";
import AddCattleHealthPopup from "./components/AddCattleHealthPopup";
import { toast } from "react-toastify";
import axiosInstance from "@/app/common/axiosInstance";

type RangeType = {
  startDate: Date | undefined;
  endDate: Date | undefined;
  key: string;
};

const page = () => {
  const [selectedRange, setSelectedRange] = useState<RangeType[]>([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);
  const [cardData, setCardData] = useState<any[]>([]);
  const API_URI = process.env.NEXT_PUBLIC_BACKEND_API_URI;

  const [hasPickedDate, setHasPickedDate] = useState(false);
 
  const [refreshData, setRefreshData] = useState(false);


  const [skeletonCardLoader, setSkeletonCardLoader] = useState(true);

  const handleDateRangeChange = (value: RangeType[]) => {
    console.log("Date range changed:", value);
    setSelectedRange(value);
  };

  const fetchCardData = async () => {
    const fromDate = selectedRange[0]?.startDate
      ? format(selectedRange[0].startDate, "yyyy-MM-dd")
      : "";
    const toDate = selectedRange[0]?.endDate
      ? format(selectedRange[0].endDate, "yyyy-MM-dd")
      : "";

    try {
      const response = await axiosInstance.get(
        `/api/dashboard/doctor/checkup/checkup-dashboard`,
        {
          params: {
            //   query: selected,
            fromDate,
            toDate,
          }
        }
      );
      console.log("Fetched Data:", response.data);
      const cards = response.data.cards.map((card: any) => ({
        ...card,
        des: card.description,
      }));
      setCardData(cards);
    } catch (error) {
      console.error("API error:", error);
    } finally {
      setSkeletonCardLoader(false);
    }
  };

  useEffect(() => {
    fetchCardData();
    setSkeletonCardLoader(true);
  }, [selectedRange]);
  return (
    <div className="bg-white flex flex-col gap-[30px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-11 py-6 sm:py-8 md:py-10 lg:py-[38px] rounded-[12px] sm:rounded-[16px] md:rounded-[20px]">
      <HeaderSection
        dateRange={selectedRange}
        setDateRange={handleDateRangeChange}
        hasPickedDate={hasPickedDate}
        setHasPickedDate={setHasPickedDate}
      />
      <CardSection cards={cardData} loading={skeletonCardLoader} count={2}/>
      <div>
        <RecentHealthCheckups refresh={refreshData}  />
      </div>
    </div>
  );
};

export default page;
