"use client";

import Image from "next/image";
import { FC, useRef, useState, useEffect } from "react";
import "react-modern-calendar-datepicker/lib/DatePicker.css";
import calander from "@/assets/calendar.png";
import { DayValue } from "react-modern-calendar-datepicker";
import add from "@/assets/plus.png";
import greaterthan from "@/assets/greaterthen.png";
import arrow from "@/assets/cattle-dashboard-arrow.png";
import Link from "next/link";
import DateRangePickerBox from "@/app/cattle-feed-management/[cattleName]/components/DateRangePickerBox";
import { DateRange } from "react-date-range";
import { format } from "date-fns";

type RangeType = {
  startDate: Date | undefined;
  endDate: Date | undefined;
  key: string;
};

interface HeaderSectionProps {
  dateRange: RangeType[];
  setDateRange: (value: RangeType[]) => void;
  hasPickedDate: boolean;
  setHasPickedDate: (value: boolean) => void;
}

const HeaderSection: FC<HeaderSectionProps> = ({
  dateRange,
  setDateRange,
  hasPickedDate,
  setHasPickedDate
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Format for display
  const formatDate = (dateValue: DayValue) => {
    if (!dateValue || typeof dateValue !== "object") return "";
    return `${dateValue.day}/${dateValue.month}/${dateValue.year}`;
  };

  // Fix: Comprehensive null checks and fallback handling
const getDisplayText = () => {
  if (hasPickedDate && dateRange[0]?.startDate && dateRange[0]?.endDate) {
    return `${format(dateRange[0].startDate, 'dd/MM/yyyy')} - ${format(dateRange[0].endDate, 'dd/MM/yyyy')}`;
  }
  return 'Date Range';
};


  // Handle date range change
const handleDateRangeChange = (item: any) => {
  setDateRange([item.selection as RangeType]);
  setHasPickedDate(true); // 👈 track that user has selected a range
};

return (
  <div className="flex flex-col w-full gap-4 sm:gap-5 md:gap-6 lg:flex-col lg:justify-start lg:items-start xl:flex-row xl:items-end xl:justify-between">
    {/* Left Section */}
    <div className="flex flex-col gap-1 sm:gap-2">
      <h1 className="text-[#4A4A4A] text-[18px] xs:text-[20px] sm:text-[22px] md:text-[24px] lg:text-[26px] xl:text-[28px] font-semibold font-dmsans">
        Cattle Checkup Management
      </h1>
      <p className="text-[#39823E] text-[12px] xs:text-sm sm:text-base font-medium font-inter flex gap-1 items-center flex-wrap">
        <Link
          href="/health-management/cattle-checkups"
          className="text-[#A4A4A4] text-[12px] xs:text-sm sm:text-base font-medium font-inter"
        >
          Dashboard
        </Link>
        <Image src={arrow} alt="arrow" width={16} className="w-auto h-auto" />
        <span className="text-[#39823E] text-[12px] xs:text-sm sm:text-base font-medium font-inter">
          Cattle Checkup Management
        </span>
      </p>
    </div>

    {/* Right Section */}
    <div className="flex flex-col w-full gap-2 ssm:flex-row ssm:items-end xs:gap-3 sm:gap-4 md:w-auto">
      {/* Date Picker Button */}
      <div ref={wrapperRef} className="relative w-full cursor-pointer xs:w-auto">
        <div
          onClick={() => setIsOpen(!isOpen)}
          className="bg-[#4A4A4A] h-[38px] xs:h-[40px] sm:h-[45px] lg:h-[47px] rounded-lg flex items-center gap-2 px-3 sm:px-4 text-white text-xs sm:text-sm font-medium font-inter w-full xs:w-[180px]"
        >
          <Image src={calander} className="w-4 h-4 sm:w-5 sm:h-5" alt="calendar" />
          <span className="ml-2 truncate" title={getDisplayText()}>{getDisplayText()}</span>
        </div>

        {isOpen && (
          <div className="absolute z-40 mt-2 rounded-lg shadow-lg sm:right-0 xs:left-0">
            <DateRange
              editableDateInputs={true}
              onChange={handleDateRangeChange}
              moveRangeOnFirstSelection={false}
              ranges={dateRange}
              className="rounded-lg shadow-lg"
              rangeColors={['#39823E']}
              color="#39823E"
            />
          </div>
        )}
      </div>

      {/* Add Medical Record Button */}
      {/* <div
        onClick={onAddClick}
        className="bg-[#39823E] xs:max-w-[180px] sm:max-w-[220px] text-white h-[36px] xs:h-[38px] sm:h-[45px] lg:h-[47px] rounded-lg flex items-center px-2 xs:px-3 sm:px-4 text-[10px] xs:text-xs sm:text-sm font-medium font-inter cursor-pointer w-full xs:w-auto"
      >
        <Image src={add} className="w-4 h-4 sm:w-5 sm:h-5" alt="Add" />
        <span className="ml-2 whitespace-nowrap">Add Medical Record</span>
      </div> */}

      {/* View Medical Records Button */}
      <Link
        href="/health-management/cattle-checkups/records"
        className="border xs:max-w-[180px] justify-between sm:w-auto border-[#39823E] text-[#39823E] h-[36px] xs:h-[38px] sm:h-[45px] lg:h-[47px] rounded-lg flex items-center px-2 xs:px-3 sm:px-4 text-[10px] xs:text-xs sm:text-sm font-medium font-inter w-full xs:w-auto"
      >
        <span className="mr-2 whitespace-nowrap">Medical Record</span>
        <Image src={greaterthan} className="w-4 h-4 sm:w-5 sm:h-5" alt=">" />
      </Link>
    </div>
  </div>
);

};

export default HeaderSection;

