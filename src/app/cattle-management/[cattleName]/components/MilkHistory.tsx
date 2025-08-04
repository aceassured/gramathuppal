"use client";

import Image from "next/image";
import plus from "@/assets/plus.png";
import cross from "@/assets/cross-dark.png";
import { useState, useEffect } from "react";
import rightClick from "@/assets/pagination-right.png";
import leftClick from "@/assets/pagination-left.png";
import { format, parseISO } from "date-fns";
import axiosInstance from "@/app/common/axiosInstance";

const MilkHistory = ({
  onCloseFeed,
  cattleName,
}: {
  onCloseFeed: () => void;
  cattleName: any;
}) => {
  const API_URI = process.env.NEXT_PUBLIC_BACKEND_API_URI;
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [milkOverview, setMilkOverview] = useState({}) as any;

  const getPaginationRange = () => {
    const delta = 1;
    const total = milkOverview?.totalPages || 1;

    // Full range from 1 to total
    const allPages = Array.from({ length: total }, (_, i) => i + 1);

    // Filter to include: first, last, current ± delta
    const visiblePages = allPages.filter(
      (i) => i === 1 || i === total || (i >= page - delta && i <= page + delta)
    );

    // Remove duplicates and sort
    return Array.from(new Set(visiblePages)).sort((a, b) => a - b);
  };


  useEffect(() => {
    axiosInstance
      .get(
        `/api/dashboard/animal/milk-history/${cattleName}/${page}`
      )
      .then((res) => {
        setMilkOverview(res?.data?.milkHistoryOverview);
        setData(res?.data?.milkHistoryOverview?.allMilkRecords);
      })
      .catch((err) => console.log(err));
  }, [page]);

  return (
    <>
      <div className="mt-8">
        <div className="flex items-start justify-between mx-8">
          <div>
            <h1 className="font-dmSans text-[16px] sm:text-[20px] font-[600] text-heading">
              Milk Production History
            </h1>
            <p className="text-sm sm:text-[16px] text-para font-medium">
              Daily milk yield data with session
            </p>
          </div>
          <div className="mt-1 cursor-pointer" onClick={onCloseFeed}>
            <Image src={cross} alt="cross" className="w-[21px] h-auto" />
          </div>
        </div>

        {/* Data table */}
        <div className="mt-6 overflow-x-auto">
          <div className="min-w-[600px] w-full">
            <div className="grid grid-cols-[1fr_1fr_1fr_1fr] gap-8 my-3 mx-8">
              <p className="font-dmSans text-[16px] text-primary font-[600] truncate" title="Session">
                Milk Grade
              </p>
              <p className="font-dmSans text-[16px] text-primary font-[600] truncate" title="Time">
                Time
              </p>
              <p className="font-dmSans text-[16px] text-primary font-[600] truncate" title="Date">
                Date
              </p>
              <p className="font-dmSans text-[16px] text-primary font-[600] truncate" title="Quantity">
                Quantity
              </p>
            </div>
            <hr className="border rounded-lg border-para opacity-20" />

            {/* Dynamic data for rows */}
            <div className="max-h-[280px] overflow-y-auto">
              {data?.length > 0 &&
                data.map((eachRecord: any) => {
                  const totalValue = Number(eachRecord?.morningMilk)+Number(eachRecord?.afternoonMilk)+Number(eachRecord?.eveningMilk)
                  return (
                    <div key={eachRecord.id}>
                      <div className="grid grid-cols-[1fr_1fr_1fr_1fr] gap-8 my-4 mx-8">
                        <p className="text-para text-[16px] truncate" title={eachRecord?.milkGrade}>{eachRecord?.milkGrade}</p>
                        <p className="text-para text-[16px] truncate">{eachRecord?.session==="MORNING"?"7:30 AM":eachRecord?.session==="AFTERNOON"?"1:00 PM":"5:00 PM"}</p>
                        <p className="text-para text-[16px] truncate" title={format(parseISO(eachRecord?.date),"dd MMM yyyy")}>{format(parseISO(eachRecord?.date),"dd MMM yyyy")}</p>
                        <p className="text-para text-[16px] truncate" title={totalValue.toFixed(2)}>{totalValue.toFixed(2)}</p>
                      </div>
                      <hr className="border rounded-lg border-para opacity-20" />
                    </div>
                  );
                })}
            </div>
          </div>
        </div>

        {/*  Pagination */}
      <div className="flex flex-col items-center justify-center gap-2 mx-4 my-6 mt-3 sm:flex-row">
        <div className="flex items-center gap-5">
          <button
            onClick={() => setPage(page - 1)}
            className="cursor-pointer border-para rounded-[8px] border px-2 py-1 disabled:cursor-auto"
            disabled={page === 1}
          >
            <Image src={leftClick} alt="left" className="w-[8px] h-auto" />
          </button>

          {getPaginationRange().map((eachPage, idx) => (
            <button
              key={idx}
              onClick={() => setPage(eachPage)}
              className={`w-6 h-6 flex items-center justify-center rounded text-sm font-dmSans ${
                page === eachPage
                  ? "bg-primary text-white"
                  : "bg-white text-black"
              }`}
            >
              {eachPage}
            </button>
          ))}

          <button
            onClick={() => setPage(page + 1)}
            className="cursor-pointer border-para rounded-[8px] border px-2 py-1 disabled:cursor-auto"
            disabled={page === milkOverview?.totalPages}
          >
            <Image src={rightClick} alt="left" className="w-[8px] h-auto" />
          </button>
        </div>
      </div>
      </div>
    </>
  );
};

export default MilkHistory;