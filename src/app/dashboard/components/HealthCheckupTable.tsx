import Image from "next/image";
import { FC } from "react";
import buttonright from "@/assets/row-data-arrow.png";
import nextarrow from "@/assets/cattle-dashboard-arrow.png";
import Link from "next/link";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const HealthCheckupTable: FC<{ tablelist: any[]; loading?: boolean }> = ({
  tablelist,
  loading = false,
}) => {
  const formattedDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div
      className={`w-full xl:w-[60%] bg-[#F7FAF7] rounded-[12px] px-4 sm:px-6 py-5 overflow-x-auto`}
    >
      {/* Header */}
      <div className="flex flex-col justify-between px-2 sm:flex-row text-buttons">
        <div className="mb-4 sm:mb-0">
          <h1 className="text-[#39823E] font-dmsans text-lg sm:text-xl font-semibold">
            {loading ? <Skeleton width={180} /> : "Recent Health Check-up"}
          </h1>
          <span className="text-[#A4A4A4] font-inter font-medium text-xs">
            {loading ? (
              <Skeleton width={220} />
            ) : (
              "Compare milk yield by species at a glance."
            )}
          </span>
        </div>
        {loading ? (
          <Skeleton width={167} height={37} borderRadius={8} />
        ) : (
          <Link
            href={"/health-management/cattle-checkups/records"}
            className="bg-[#39823E] w-full xxs:w-[167px] h-[37px] rounded-md text-white flex justify-between items-center px-4 py-2 mt-2 sm:mt-0"
          >
            <span className="text-xs font-medium font-inter">
              See All Check Ups
            </span>
            <Image src={buttonright} className="w-4 h-4" alt=">" />
          </Link>
        )}
      </div>

      {/* Table rows */}
      <div className="px-2 mt-3">
        <div className="max-md:w-[700px] md:w-full overflow-x-auto">
          <ul className="h-[300px] lg:h-[360px] overflow-y-auto customScrollBar pr-2">
            {(loading ? Array.from({ length: 5 }) : tablelist).map(
              (_, index) => {
                const item = tablelist[index];
                return (
                  <li
                    key={index}
                    className="flex justify-between items-center border-b border-[#E4E4E7] py-4 min-w-[700px] gap-2"
                  >
                    {/* Cattle Name */}
                    <div className="w-[25%]">
                      <span className="block font-medium font-dmsans text-[#18181B] text-sm">
                        {loading ? (
                          <Skeleton width={100} />
                        ) : (
                          `#${item?.cattleName}`
                        )}
                      </span>
                      <span className="block text-sm font-inter font-medium text-[#71717A]">
                        {loading ? (
                          <Skeleton width={80} />
                        ) : (
                          item?.cattle?.type?.charAt(0).toUpperCase() +
                          item?.cattle?.type?.slice(1).toLowerCase()
                        )}
                      </span>
                    </div>

                    {/* Date */}
                    <div className="w-[20%]">
                      <span className="block font-medium font-dmsans text-[#18181B] text-sm">
                        {loading ? <Skeleton width={50} /> : "Date"}
                      </span>
                      <span className="block text-sm font-inter font-medium text-[#71717A]">
                        {loading ? (
                          <Skeleton width={90} />
                        ) : (
                          formattedDate(item?.date)
                        )}
                      </span>
                    </div>

                    {/* Prescription */}
                    <div className="w-[45%]">
                      <span className="block font-medium font-dmsans text-[#18181B] text-sm">
                        {loading ? <Skeleton width={90} /> : "Prescription"}
                      </span>
                      <span title={item?.prescription} className="block text-sm font-inter font-medium text-[#71717A] truncate overflow-hidden whitespace-nowrap max-w-full">
                        {loading ? (
                          <Skeleton width="100%" />
                        ) : (
                          item?.prescription
                        )}
                      </span>
                    </div>

                    {/* Arrow Button */}
                    <div className="flex items-center justify-center flex-shrink-0 w-8 h-8">
                      {loading ? (
                        <Skeleton circle height={32} width={32} />
                      ) : (
                        <Link
                          href={`/health-management/cattle-checkups/records/${item?.cattleName}`}
                          className="flex items-center justify-center w-8 h-8 border border-gray-400 rounded-md cursor-pointer"
                        >
                          <Image
                            src={nextarrow}
                            alt="next"
                            className="w-4 h-4"
                          />
                        </Link>
                      )}
                    </div>
                  </li>
                );
              }
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default HealthCheckupTable;
