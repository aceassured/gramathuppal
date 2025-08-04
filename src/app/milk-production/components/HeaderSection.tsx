import Image from 'next/image';
import calander from '@/assets/calendar.png';
import add from '@/assets/plus.png';
import greaterthan from '@/assets/greaterthen.png';
import Link from 'next/link';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import { DateRange } from 'react-date-range';
import { FC, useEffect, useRef, useState } from 'react';
import { format } from 'date-fns';


type RangeType = {
  startDate: Date | undefined;
  endDate: Date | undefined;
  key: string;
};
interface HeaderSectionProps {
  dateRange: RangeType[];
  setDateRange: (value: RangeType[]) => void;
  selectedSession: string;
  setSelectedSession: (session: string) => void;
  hasPickedDate: boolean;
  setHasPickedDate: (value: boolean) => void;
  onAddClick: () => void;
}

const HeaderSection: FC<HeaderSectionProps> = ({
  dateRange,
  setDateRange,
  selectedSession,
  setSelectedSession,
  hasPickedDate,
  setHasPickedDate,
  onAddClick
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const wrapperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
          setIsOpen(false);
        }
      };
  
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

  const getDisplayText = () => {
    if (hasPickedDate && dateRange[0]?.startDate && dateRange[0]?.endDate) {
      return `${format(dateRange[0].startDate, "dd/MM/yyyy")} - ${format(dateRange[0].endDate, "dd/MM/yyyy")}`;
    }
    return "Date Range";
  };

  const handleDateRangeChange = (item: any) => {
    setDateRange([item.selection as RangeType]);
    setHasPickedDate(true);
  };

  const sessions = ["Overall", "Morning", "Afternoon", "Evening"];

  return (
    <div className="flex flex-col w-full gap-4 xl:gap-6 xll:flex-row md:justify-between">
      {/* Left Section */}
      <div className="flex flex-col gap-1 ssm:gap-1.5 sm:gap-2">
        <h1 className="text-[#4A4A4A] font-dmsans font-semibold text-[18px] xs:text-[20px] ssm:text-[22px] sm:text-[24px] lg:text-[26px] xl:text-[28px]">
          Milk Production
        </h1>
        <p className="text-[#39823E] text-xs xs:text-sm ssm:text-sm sm:text-base font-medium font-inter">
          Dashboard
        </p>
      </div>

      {/* Right Section */}
      <div className="flex flex-col flex-wrap gap-2 xl:items-end xl:flex-row ssm:gap-3 sm:flex-nowrap sm:gap-4">
         <div className="overflow-x-auto xs:w-full sm:w-auto">
          <ul className="flex">
            {sessions.map((label, i, arr) => (
              <li
                key={label}
                onClick={() => setSelectedSession(label)}
                className={`min-w-[100px] px-4 py-[16px] h-[40px] sm:h-[47px] flex justify-center items-center cursor-pointer text-xs sm:text-sm font-inter font-medium
          ${
            selectedSession === label
              ? "bg-primary text-white"
              : "bg-[#F5F5F5] text-[#A4A4A4]"
          }
          ${i === 0 ? "rounded-l-lg" : ""} ${
                  i === arr.length - 1 ? "rounded-r-lg" : ""
                }`}
              >
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* Date Picker */}

        <div className='flex flex-wrap w-full gap-3 mt-2 xl:flex-nowrap xl:w-auto sm:mt-0'>

        
        <div ref={wrapperRef} className="relative xs:w-full xxs:w-auto">
          <div
            onClick={() => setIsOpen(!isOpen)}
            className="bg-[#4A4A4A] w-full xxs:w-[180px] h-[40px] sm:h-[47px] rounded-lg flex gap-2 items-center text-white cursor-pointer text-xs sm:text-sm font-medium font-inter px-3 sm:px-4"
          >
            <Image src={calander} className="w-4 h-4 sm:w-5 sm:h-5" alt="calendar" />
            <span className="ml-2 truncate" title={getDisplayText()}>{getDisplayText()}</span>
          </div>

          {isOpen && (
            <div className="absolute z-40 mt-2 rounded-lg shadow-lg sm:right-0 sm:left-0 xs:left-0">
              <DateRange
                editableDateInputs={true}
                onChange={handleDateRangeChange}
                moveRangeOnFirstSelection={false}
                ranges={dateRange}
                className="rounded-lg shadow-lg"
                rangeColors={["#39823E"]}
              />
            </div>
          )}
        </div>

        {/* Add & View Record Buttons */}
        {/* <div onClick={onAddClick} className="flex xs:w-full xxs:w-auto items-center cursor-pointer bg-[#39823E] text-white rounded-lg px-2 xs:px-3 sm:px-4 h-[36px] sm:h-[47px] text-xs sm:text-sm font-medium font-inter w-full sm:w-auto">
          <Image src={add} className="w-4 h-4 sm:w-5 sm:h-5" alt="Add" />
          <span className="ml-2">Add Milk Record</span>
        </div> */}
        <Link
          href="/milk-production/milk-production-record"
          className="flex items-center justify-between border xs:w-full xxs:w-auto border-[#39823E] text-[#39823E] rounded-lg px-2 sm:px-4 h-[40px] sm:h-[47px] text-xs sm:text-sm font-medium font-inter w-full sm:w-auto"
        >
          <span className="mr-2">Milk Record</span>
          <Image src={greaterthan} className="w-4 h-4 sm:w-5 sm:h-5" alt="greater than" />
        </Link>
        </div>
      </div>
    </div>
  );
};

export default HeaderSection;
