"use client";

import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Select from "react-select";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const filterOptions = [
  { label: "Week", value: "Week" },
  { label: "Month", value: "Month" },
  { label: "Quarter", value: "Quarter" },
  { label: "Year", value: "Year" },
];

const PieChartSection = ({
  data,
  COLORS,
  selectedDays,
  onChange,
  loading,
}: any) => {
  const customStyles = {
    control: (base: any) => ({
      ...base,
      backgroundColor: "transparent",
      // border: "none",
      border: "1px solid #d1d5db",
      borderRadius: "0.375rem",
      padding: "0px 4px", // Tighter padding
      fontSize: "12px",
      boxShadow: "none",
      cursor: "pointer",
      minHeight: "30px",
      height: "32px", // Reduced height
      // width: "100px", // Reduced width
      display: "flex",
      alignItems: "center",
      justifyContent: "end",
      "&:hover": {
        border: "1px solid #d1d5db",
      },
    }),
    valueContainer: (base: any) => ({
      ...base,
      padding: "4px 4px", // Remove extra padding inside input
    }),
    indicatorsContainer: (base: any) => ({
      ...base,
      padding: "0px 4px", // Tighter space around the arrow
    }),
    dropdownIndicator: (base: any) => ({
      ...base,
      padding: "0px", // Remove padding around arrow icon
      color: "#4B5563", // Optional: subtle gray
    }),
    option: (base: any, state: any) => ({
      ...base,
      backgroundColor: state.isSelected
        ? "#2563eb"
        : state.isFocused
        ? "#e0e7ff"
        : "white",
      color: state.isSelected ? "#F5F5F5" : "#1f2937",
      fontSize: "12px",
      padding: "4px 8px",
      lineHeight: "1.1",
    }),
    placeholder: (base: any) => ({
      ...base,
      color: "#A4A4A4",
      fontSize: "12px",
    }),
    singleValue: (base: any) => ({
      ...base,
      fontSize: "12px",
      color: "#1f2937",
    }),
    input: (base: any) => ({
      ...base,
      fontSize: "12px",
      padding: 0, // Removes unwanted spacing
      margin: 0,
    }),
    indicatorSeparator: () => ({
      display: "none",
    }),
    menu: (base: any) => ({
      ...base,
      zIndex: 50,
      maxHeight: "140px",
      width: "120px", // Set dropdown width
      overflowY: "auto",
    }),
  };

  return (
    <div
      className={`w-full xl:w-[40%] bg-[#F7FAF7] rounded-[12px] px-4 sm:px-6 py-6 h-auto`}
    >
      {/* Header */}
      <div className="flex flex-col items-start justify-between gap-2 mb-4 sm:flex-row sm:items-center">
        <div>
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
          <Skeleton width={140} height={35} borderRadius={8} />
        ) : (
          <div className="w-[120px] items-end justify-end text-sm ">
            <Select
              value={filterOptions.find((opt) => opt.value === selectedDays)}
              onChange={(selectedOption) => onChange(selectedOption?.value)}
              options={filterOptions}
              styles={customStyles}
              isSearchable={false}
              classNamePrefix="react-select border"
            />
          </div>
        )}
      </div>

      {/* Chart + Legend */}
      <div className="flex flex-col items-end justify-between mt-14 sm:flex-row">
        {/* Legend */}
        <div className="w-full pl-0 space-y-3 sm:w-1/3 ">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex items-center space-x-2">
                  <Skeleton width={12} height={12} />
                  <Skeleton width={120} height={16} />
                </div>
              ))
            : data.map((entry: any, i: number) => (
                <div key={entry.name} className="flex items-center space-x-2">
                  <div
                    className="w-[21px] h-[21px] rounded-[6px]"
                    style={{ backgroundColor: COLORS[i] }}
                  ></div>
                  <span className="text-[16px] text-[#A4A4A4] font-inter font-medium">
                    {entry.name} - {entry.value}
                  </span>
                </div>
              ))}
        </div>

        {/* Pie Chart */}
        <div className="flex justify-center w-full sm:w-2/3">
          <div className="w-[317px] h-[317px]">
            {loading ? (
              <Skeleton circle width={317} height={317} />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    innerRadius="60%"
                    outerRadius="100%"
                    dataKey="value"
                    cx="50%"
                    cy="50%"
                  >
                    {data.map((_: any, i: number) => (
                      <Cell key={`cell-${i}`} fill={COLORS[i]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PieChartSection;
