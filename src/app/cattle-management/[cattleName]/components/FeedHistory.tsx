"use client";

import Image from "next/image";
import plus from "@/assets/plus.png";
import cross from "@/assets/cross-dark.png";
import { useEffect, useState } from "react";
import lowerExceptFirst from "@/app/common/lowerExceptFirst";
import { format } from "date-fns";
import { parseISO } from "date-fns";
import rightClick from "@/assets/pagination-right.png";
import leftClick from "@/assets/pagination-left.png";
import axiosInstance from "@/app/common/axiosInstance";

const FeedHistory = ({
  onCloseFeed,
  cattleName,
}: {
  onCloseFeed: () => void;
  cattleName: any;
}) => {
  const API_URI = process.env.NEXT_PUBLIC_BACKEND_API_URI;
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [feedOverview, setFeedOverview] = useState({}) as any;
  const getPaginationRange = () => {
    const delta = 1;
    const total = feedOverview?.totalPages || 1;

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
      .get(`/api/dashboard/animal/feed-history/${cattleName}/${page}`)
      .then((res) => {
        setFeedOverview(res?.data?.feedHistoryOverview);
        setData(res?.data?.feedHistoryOverview?.feedHistory);
      })
      .catch((err) => console.log(err));
  }, [page]);

  console.log(data);
  return (
    <>
      <div className="mt-8">
        <div className="flex items-start justify-between mx-8">
          <div className="flex items-end gap-6 feed-and-calf-options">
            <div>
              <h1 className="font-dmSans text-[20px] font-[600] text-heading">
                Feed History
              </h1>
              <p className="text-sm sm:text-[16px] text-para font-[500]">
                Daily feed records for this cattle
              </p>
            </div>
          </div>
          <div className="cursor-pointer" onClick={onCloseFeed}>
            <Image src={cross} alt="cross" className="w-[21px] h-auto" />
          </div>
        </div>

        {/* Popup date table */}
        <div className="mt-6 overflow-x-auto">
          <div className="min-w-[800px] w-full">
            <div className="grid grid-cols-[2fr_2fr_2fr_3fr_1fr] my-3 mx-8 whitespace-nowrap">
              <p className="font-dmSans text-[16px] text-primary font-[600] truncate" title="Session">
                Session
              </p>
              <p className="font-dmSans text-[16px] text-primary font-[600] truncate" title="Time">
                Time
              </p>
              <p className="font-dmSans text-[16px] text-primary font-[600] truncate" title="Date">
                Date
              </p>
              <p className="font-dmSans text-[16px] text-primary font-[600] truncate" title="Feed Type">
                Feed Type
              </p>
              <p className="font-dmSans text-[16px] text-primary font-[600] truncate" title="Quantity">
                Quantity
              </p>
            </div>
            <hr className="border rounded-lg border-para opacity-20" />

            {/* row data */}
            <div className="max-h-[280px] overflow-y-auto">
              {data?.length > 0 &&
                data.map((eachRecord: any) => {
                  return (
                    <div key={eachRecord?.id}>
                      <div className="grid grid-cols-[2fr_2fr_2fr_3fr_1fr] mx-8 my-4">
                        <p className="text-para text-[16px] truncate" title={lowerExceptFirst(eachRecord?.session)}>
                          {lowerExceptFirst(eachRecord?.session)}
                        </p>
                        <p className="text-para text-[16px] truncate">
                          {eachRecord?.session === "MORNING"
                            ? "7:30 AM"
                            : eachRecord?.session === "AFTERNOON"
                            ? "1:00 PM"
                            : "5:00 PM"}
                        </p>
                        <p className="text-para text-[16px] truncate" title={format(parseISO(eachRecord?.date), "dd MMMM, yyyy")}>
                          {format(parseISO(eachRecord?.date), "dd MMMM, yyyy")}
                        </p>
                        <p className="text-para text-[16px] truncate" title={eachRecord?.feedName}>
                          {eachRecord?.feedName}
                        </p>
                        <p className="text-para text-[16px] truncate" title={eachRecord?.quantity + " " + eachRecord?.unit}>
                          {eachRecord?.quantity} {eachRecord?.unit}
                        </p>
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
              disabled={page === feedOverview?.totalPages}
            >
              <Image src={rightClick} alt="left" className="w-[8px] h-auto" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default FeedHistory;
