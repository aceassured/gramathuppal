import { isSameMonth, parse } from "date-fns";
import { useEffect, useRef } from "react";
import Skeleton from "react-loading-skeleton";


interface MilkProductionReportProps {
  table: any[];
  session: string;
  setSession: (value: string) => void;
  loading: boolean
}
const MilkProductionReport = ({
  table,
  session,
  setSession,
  loading,
}: MilkProductionReportProps) => {
  const sessions = ["Overall", "Morning", "Afternoon", "Evening"];

  const currentMonthRef = useRef<HTMLTableRowElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  // Scroll only the inner table container to current month row
  useEffect(() => {
    if (!loading && currentMonthRef.current && scrollContainerRef.current) {
      const rowOffsetTop = currentMonthRef.current.offsetTop;
      scrollContainerRef.current.scrollTo({
        top: rowOffsetTop - 10, // Add slight margin
        behavior: "smooth",
      });
    }
  }, [loading]);

  return (
    <div className="w-full xl:w-7/12 min-h-[465px] bg-[#F7FAF7] rounded-[12px] p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col items-start justify-between gap-2 mb-4 sm:flex-row sm:items-center">
        <div className="sm:w-1/2">
          <h1 className="text-lg font-semibold text-primary sm:text-xl font-dmsans">
            {loading ? <Skeleton width={180} /> : "Milk Production Report"}
          </h1>
          <span className="text-[#A4A4A4] font-inter font-medium text-xs">
            {loading
              ? <Skeleton width={250} />
              : "Complete log of cow, goat, and buffalo milk yield."}
          </span>
        </div>
        <div className="w-full overflow-x-auto sm:w-1/2">
          <ul className="flex min-w-max">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} width={100} height={37} style={{ marginRight: 4 }} />
                ))
              : sessions.map((label, i, arr) => (
                  <li
                    key={label}
                    onClick={() => setSession(label)}
                    className={`min-w-[100px] px-4 h-[37px] flex justify-center items-center cursor-pointer text-xs font-inter font-medium
                      ${session === label ? "bg-primary text-white" : "bg-white text-[#A4A4A4]"}
                      ${i === 0 ? "rounded-l-lg" : ""} ${i === arr.length - 1 ? "rounded-r-lg" : ""}`}
                  >
                    {label}
                  </li>
                ))}
          </ul>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <div
          ref={scrollContainerRef}
          className="min-w-[500px] overflow-y-auto customScrollBar scrollbar h-[360px] mt-2"
        >
          <table className="min-w-full text-sm text-left text-gray-700 border-separate border-spacing-y-6">
            <thead className="font-medium text-green-700">
              <tr>
                {["Month", "Cow Milk L", "Goat Milk L", "Buffalo Milk L", "Total Milk L"].map((h, i) => (
                  <th key={i} className="px-4 py-2 text-sm font-medium font-dmsans whitespace-nowrap">
                    {loading ? <Skeleton width={90} /> : h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading
                ? Array.from({ length: 4 }).map((_, rowIndex) => (
                    <tr key={rowIndex} className="border-b border-gray-300 shadow-sm">
                      {Array.from({ length: 5 }).map((_, colIndex) => (
                        <td key={colIndex} className="px-4 py-2">
                          <Skeleton width={80} />
                        </td>
                      ))}
                    </tr>
                  ))
                : table.map((item, i) => {
                    const parsedDate = parse(
                      `${item.Month} ${new Date().getFullYear()}`,
                      "MMMM yyyy",
                      new Date()
                    );
                    const isCurrent = isSameMonth(parsedDate, new Date());

                    return (
                      <tr
                        key={i}
                        ref={isCurrent ? currentMonthRef : null}
                        className={`border-b border-gray-300 shadow-sm ${isCurrent ? "bg-white" : ""}`}
                      >
                        <td className="py-2 px-4 font-dmsans font-medium text-[#52525B] whitespace-nowrap">
                          {item.Month}
                        </td>
                        <td className="px-4 py-2 whitespace-nowrap">
                          {Number(item.CowMilkL).toFixed(2)}
                        </td>
                        <td className="px-4 py-2 whitespace-nowrap">
                          {Number(item.GoatMilkL).toFixed(2)}
                        </td>
                        <td className="px-4 py-2 whitespace-nowrap">
                          {Number(item.BuffaloMilkL).toFixed(2)}
                        </td>
                        <td className="px-4 py-2 whitespace-nowrap">
                          {Number(item.TotalMilkL).toFixed(2)}
                        </td>
                      </tr>
                    );
                  })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MilkProductionReport;
