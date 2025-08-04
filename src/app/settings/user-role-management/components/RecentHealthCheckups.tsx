"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import rowDataArrow from "@/assets/row-data-arrow.png";
import { format, parseISO } from "date-fns";
import { useRouter } from "next/navigation";
import rightClick from "@/assets/pagination-right.png";
import leftClick from "@/assets/pagination-left.png";
import lowerExceptFirst from "@/app/common/lowerExceptFirst";
import Skeleton from "react-loading-skeleton";
import axiosInstance from "@/app/common/axiosInstance";

interface Props {
  data: any;
}
const RecentHealthCheckups = ({ data }: Props) => {
  const [milkOverview, setMilkOverview] = useState({}) as any;

  const [allRecords, setAllRecords] = useState([]);
  const [skeletonRecentLoader, setSkeletonRecentLoader] = useState(false);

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

  // const fetchRecentData = async () => {
  //   setSkeletonRecentLoader(true); // start loader before fetch
  //   try {
  //     const res = await axiosInstance.get(
  //       `/api/dashboard/doctor/checkup/get-all-records/${page}`
  //     );
  //     console.log(res);
  //     setMilkOverview(res?.data?.checkupOverview);
  //     setAllRecords(res?.data?.checkupOverview?.allCheckups);
  //   } catch (error) {
  //     console.log(error);
  //   } finally {
  //     setSkeletonRecentLoader(false); // stop loader after response
  //   }
  // };
  // useEffect(() => {
  //   fetchRecentData();
  // }, [page]);

  return (
    <div className=" rounded-[20px]">
      <div className="flex flex-col items-start justify-between gap-4 xxl:items-end xxl:flex-row xxl:gap-0">
        <div>
          <h1 className="font-dmSans text-[20px] text-primary font-semibold">
            Assigned Roles for Users
          </h1>
          <div className="flex items-center gap-2">
            <p className="text-[#A4A4A4] font-inter text-[12px] font-[500]">
              View and configure the roles assigned to each user for streamlined
              access control.
            </p>
          </div>
        </div>
      </div>

      {/* Cattle Table */}
      <div className="mt-6 overflow-x-auto">
        <div className="min-w-[900px] max-h-[500px] w-full">
          {/* Heading row */}
          <div className="grid grid-cols-[2fr_2fr_4fr_5fr] bg-[#39823E1A] py-5 px-10 text-heading text-[16px] whitespace-nowrap rounded-2xl gap-3 font-[500]">
            <p className="text-left truncate" title="Cattle Type">
              Employee ID
            </p>
            <p className="text-left truncate" title="Cattle ID">
              Name
            </p>
            <p className="text-left truncate" title="Date">
              Email ID
            </p>
            <p className="text-left truncate" title="Presecription">
              Address
            </p>
          </div>

          {/* Data row */}

          {skeletonRecentLoader
            ? Array.from({ length: 5 }).map((_, index) => (
                <div key={index}>
                  <div className="grid grid-cols-[2fr_2fr_4fr_5fr] py-3 items-center text-[14px] gap-3">
                    <Skeleton height={18} />
                    <Skeleton height={18} />
                    <Skeleton height={18} />
                    <Skeleton height={18} width={220} />
                  </div>
                  <div className="w-full">
                    <hr className="border rounded-lg border-para opacity-20" />
                  </div>
                </div>
              ))
            : data?.length > 0 &&
              data?.map((eachRecord: any) => {
                return (
                  <div key={eachRecord.id}>
                    <div
                      className="grid grid-cols-[2fr_2fr_4fr_5fr] py-4 px-10 text-[#4A4A4A] text-[14px] whitespace-nowrap items-center gap-3"
                      key={eachRecord.id}
                    >
                      <p
                        className="text-left truncate"
                        title={(eachRecord?.id).toString()}
                      >
                        {(eachRecord?.id).toString()}
                      </p>

                      {/* Cattle ID */}
                      <p
                        className="text-left truncate"
                        title={`${eachRecord?.name}`}
                      >
                        {eachRecord?.name}
                      </p>

                      {/* Date */}
                      <p
                        className="text-left truncate"
                        title={eachRecord.email}
                      >
                        {(eachRecord.email)}
                      </p>

                      {/* Prescription (with ellipsis) */}
                      <p
                        title={eachRecord?.address}
                        className="text-left truncate text-ellipsis overflow-hidden max-w-[300px]"
                      >
                        {lowerExceptFirst(eachRecord.address)}
                      </p>

                      {/* Description (with ellipsis) */}
                    </div>
                    <div className="w-full">
                      <hr className="border rounded-lg border-para opacity-20" />
                    </div>
                  </div>
                );
              })}
        </div>
      </div>

      {/* Pagination */}
      <div className="flex flex-col items-start justify-between gap-2 mx-4 mt-4 ssm:flex-row sm:items-center sm:gap-4">
        <p className="text-sm text-[#4A4A4A] font-inter">
          Showing {getStartEntry()} to {pageSize * page} of{" "}
          {data?.length} entries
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

export default RecentHealthCheckups;
