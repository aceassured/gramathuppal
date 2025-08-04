"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import rowDataArrow from "@/assets/row-data-arrow.png";
import { format, parseISO } from "date-fns";
import { useRouter } from "next/navigation";
import rightClick from "@/assets/pagination-right.png";
import leftClick from "@/assets/pagination-left.png";
import whitePlus from "@/assets/white-plus.png";
import lowerExceptFirst from "@/app/common/lowerExceptFirst";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import axiosInstance from "@/app/common/axiosInstance";

type Props = {
  onAddClick: () => void;
};

const RecentMilkProductionRecord = ({ onAddClick }: Props) => {
  const API_URI = process.env.NEXT_PUBLIC_BACKEND_API_URI;

  const [milkOverview, setMilkOverview] = useState({}) as any;

  const [allRecords, setAllRecords] = useState([]);
  const [skeletonRecentLoader, setSkeletonRecentLoader] = useState(true);

  const router = useRouter();

  const [page, setPage] = useState(1);
  const pageSize = 25;

  const getStartEntry = () => {
    return (page - 1) * pageSize + 1;
  };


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
      .get(`/api/dashboard/milk/all-milk-records/${page}`)
      .then((res) => {
        setMilkOverview(res?.data?.milkOverview);
        setAllRecords(res?.data?.milkOverview?.allRecords);
      })
      .catch((err) => console.log(err))
      .finally(() => {
        setTimeout(() => {
          setSkeletonRecentLoader(false); // End loading after delay for UX
        }, 500);
      });
  }, [page]);

  return (
    <div className=" rounded-[20px] bg-[#F7FAF7] py-6  my-4">
      <div className="flex flex-col gap-4 mx-4 sm:flex-row sm:justify-between sm:items-center sm:gap-6 xxl:mx-8">
        {/* Left Section: Heading */}
        <div>
          <h1 className="text-[18px] sm:text-[20px] font-dmSans font-semibold text-primary">
            Recent Milk Production Record
          </h1>
          <div className="flex items-center gap-2 mt-1 sm:mt-0">
            <p className="text-xs sm:text-sm text-[#A4A4A4] font-inter font-medium">
              Recently collected milk yield by species
            </p>
          </div>
        </div>

        {/* Right Section: Add Button */}
        <div className="flex justify-start sm:justify-end">
          <div
            className="bg-primary cursor-pointer flex gap-2 items-center rounded-lg py-2.5 px-3.5"
            onClick={onAddClick}
          >
            <Image src={whitePlus} alt="add" width={20} className="h-auto" />
            <p className="text-sm font-medium text-white">Add Milk Record</p>
          </div>
        </div>
      </div>

      {/* Cattle Table */}
      <div className="mt-6 overflow-x-auto">
        <div className="min-w-[1000px] max-h-[500px] w-full">
          {/* Heading row */}
          <div className="grid grid-cols-[2fr_3fr_4fr_4fr_3fr_4fr_3fr_3fr_2fr] bg-[#39823E1A] py-3 text-heading text-[16px] whitespace-nowrap rounded-2xl mx-4 gap-3 font-[500]">
            <p></p>
            <p className="truncate" title="Cattle Type">Cattle Type</p>
            <p className="truncate" title="Cattle ID">Cattle ID</p>
            <p className="truncate" title="Date">Date</p>
            <p className="truncate" title="Morning Milk">Morning Milk</p>
            <p className="truncate" title="Afternoon Milk">Afternoon Milk</p>
            <p className="truncate" title="Evening Milk">Evening Milk</p>
            <p className="truncate" title="Milk Grade">Milk Grade</p>
            <p></p>
          </div>

          {/* Data row */}

          {!skeletonRecentLoader
            ? allRecords?.length > 0 &&
              allRecords?.map((eachRecord: any) => (
                <div key={eachRecord.id}>
                  <div className="grid grid-cols-[2fr_3fr_4fr_4fr_3fr_4fr_3fr_3fr_2fr] py-3 text-[#4A4A4A] text-[14px] whitespace-nowrap items-center mx-4 gap-3">
                    <div className="w-10 h-10 rounded-[50%] overflow-hidden ml-4 flex object-cover">
                      <Image
                        src={eachRecord?.cattle?.image1}
                        width={100}
                        height={100}
                        alt="image1"
                        className="object-cover rounded-[50%]"
                      />
                    </div>
                    <p className="text-left truncate" title={lowerExceptFirst(eachRecord?.cattle?.type)}>
                      {lowerExceptFirst(eachRecord?.cattle?.type)}
                    </p>
                    <p className="text-left truncate" title={`#${eachRecord?.cattle?.cattleName}`}>
                      {"#" + eachRecord?.cattle?.cattleName}
                    </p>
                    <p className="text-left truncate" title={format(parseISO(eachRecord.date), "MMM dd, yyyy")}>
                      {format(parseISO(eachRecord.date), "MMM dd, yyyy")}
                    </p>
                    <p className="text-left truncate" title={lowerExceptFirst(eachRecord.morningMilk)}>
                      {lowerExceptFirst(eachRecord.morningMilk)} L
                    </p>
                    <p className="text-left truncate" title={lowerExceptFirst(eachRecord.afternoonMilk)}>
                      {lowerExceptFirst(eachRecord.afternoonMilk)} L
                    </p>
                    <p className="text-left truncate" title={eachRecord.eveningMilk}>{eachRecord.eveningMilk} L</p>
                    <p className="text-left truncate" title={eachRecord.milkGrade}>{eachRecord.milkGrade}</p>
                    <div
                      className="flex justify-center"
                      onClick={() =>
                        router.push(
                          `milk-production/${eachRecord?.cattle?.cattleName}`
                        )
                      }
                    >
                      <button className="bg-[#0E9347] rounded px-1 py-1">
                        <Image
                          src={rowDataArrow}
                          alt="arrow"
                          width={18}
                          height={18}
                        />
                      </button>
                    </div>
                  </div>
                  <div className="w-full">
                    <hr className="border rounded-lg border-para opacity-20" />
                  </div>
                </div>
              ))
            : // 🟡 Skeleton Rows
              [...Array(6)].map((_, index) => (
                <div
                  className="grid grid-cols-[2fr_3fr_4fr_4fr_3fr_4fr_3fr_3fr_2fr] py-4 mx-4 gap-3"
                  key={index}
                >
                  <Skeleton circle width={40} height={40} />
                  {[...Array(7)].map((_, i) => (
                    <Skeleton key={i} height={20} />
                  ))}
                  <Skeleton width={20} height={20} />
                </div>
              ))}
        </div>
      </div>

      {/*  Pagination */}
      <div className="flex flex-col items-start justify-between gap-2 mx-4 mt-4 ssm:flex-row sm:items-center sm:gap-4">
        <p className="text-sm text-[#4A4A4A] font-inter">
          Showing {getStartEntry()} to {pageSize * page} of {allRecords?.length}{" "}
          entries
        </p>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Prev Button */}
          <button
            onClick={() => setPage(page - 1)}
            className="border border-[#C4C4C4] rounded-[8px] px-2 py-1 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={page === 1}
          >
            <Image src={leftClick} alt="left" className="w-[8px] h-auto" />
          </button>

          {/* Page Numbers */}
          {getPaginationRange().map((eachPage, idx) => (
            <button
              key={idx}
              onClick={() => setPage(eachPage)}
              className={`w-6 h-6 flex items-center justify-center rounded text-sm font-dmSans ${
                page === eachPage
                  ? "bg-primary text-white"
                  : "bg-white border border-[#C4C4C4] text-black"
              }`}
            >
              {eachPage}
            </button>
          ))}

          {/* Next Button */}
          <button
            onClick={() => setPage(page + 1)}
            className="border border-[#C4C4C4] rounded-[8px] px-2 py-1 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={page === milkOverview?.totalPages}
          >
            <Image src={rightClick} alt="right" className="w-[8px] h-auto" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecentMilkProductionRecord;
