'use client';

import Image from 'next/image';
import { FC, useRef, useState, useEffect } from 'react';
import { DateRange } from "react-date-range";
import { format } from 'date-fns';
import calander from '@/assets/calendar.png';

type RangeType = {
  startDate: Date | undefined;
  endDate: Date | undefined;
  key: string;
};

interface HeaderSectionProps {
  labels: string[];
  selected: string;
  setSelected: (value: string) => void;
  dateRange: RangeType[];
  setDateRange: (value: RangeType[]) => void;
  hasPickedDate: boolean;
  setHasPickedDate: (value: boolean) => void;
}

const HeaderSection: FC<HeaderSectionProps> = ({ 
  labels, 
  selected, 
  setSelected, 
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
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Get display text for the date range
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
    <div className="flex flex-col w-full gap-4 md:flex-row md:justify-between md:gap-0">
      {/* Left Section */}
      <div className="flex flex-col gap-1 sm:gap-2">
        <h1 className="text-[#4A4A4A] text-[20px] sm:text-[22px] md:text-[24px] lg:text-[26px] xl:text-[28px] font-semibold font-dmsans">
          Dashboard
        </h1>
        <p className="text-[#39823E] text-sm sm:text-base font-medium font-inter">Dashboard</p>
      </div>

      {/* Right Section */}
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:gap-4">
        {/* Filter Tabs */}
        <ul className="flex items-center justify-start overflow-x-auto xs:w-full xxs:w-auto sm:justify-center sm:overflow-visible">
          {labels.map((label, index) => {
            const isSelected = label === selected;
            const commonClasses =
              'min-w-[60px] xs:w-full sm:w-[72px] h-[40px] sm:h-[47px] flex justify-center items-center cursor-pointer text-xs sm:text-sm font-medium font-inter';

            let dynamicClass = '';
            if (index === 0) {
              dynamicClass = isSelected
                ? 'bg-[#39823E] text-white rounded-l-lg'
                : 'bg-[#F5F5F5] text-[#A4A4A4] rounded-l-lg';
            } else if (index === labels.length - 1) {
              dynamicClass = isSelected
                ? 'bg-[#39823E] text-white rounded-r-lg'
                : 'bg-[#F5F5F5] text-[#A4A4A4] rounded-r-lg';
            } else {
              dynamicClass = isSelected ? 'bg-[#39823E] text-white' : 'bg-[#F5F5F5] text-[#A4A4A4]';
            }

            return (
              <li
                key={label}
                onClick={() => setSelected(label)}
                className={`${commonClasses} ${dynamicClass}`}
              >
                {label}
              </li>
            );
          })}
        </ul>

        {/* Calendar Range Picker Trigger */}
        <div ref={wrapperRef} className="relative">
          <div
            onClick={() => setIsOpen(!isOpen)}
            className="bg-[#4A4A4A] w-full xxs:w-[180px] h-[40px] sm:h-[47px] rounded-lg flex gap-2 items-center text-white cursor-pointer text-xs sm:text-sm font-medium font-inter px-3 sm:px-4"
          >
            <Image src={calander} className="w-4 h-4 sm:w-5 sm:h-5" alt="calendar" />
            <span className="ml-2 truncate" title={getDisplayText()}>{getDisplayText()}</span>
          </div>

          {/* Date Picker Panel */}
          {isOpen && (
            <div className="absolute z-40 mt-2 rounded-lg shadow-lg sm:right-0 sm:left-auto xs:left-0">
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
      </div>
    </div>
  );
};

export default HeaderSection;




// "use client";

// import Image from "next/image";
// import { FC, useRef, useState, useEffect } from "react";
// import { DateRange } from "react-date-range";
// import { format } from "date-fns";
// import calander from "@/assets/calendar.png";

// type RangeType = {
//   startDate?: Date;
//   endDate?: Date;
//   key: string;
// };

// interface HeaderSectionProps {
//   labels: string[];
//   selected: string;
//   setSelected: (value: string) => void;
//   dateRange: RangeType[];
//   setDateRange: (value: RangeType[]) => void;
//   hasPickedDate: boolean;
//   setHasPickedDate: (value: boolean) => void;
// }

// const HeaderSection: FC<HeaderSectionProps> = ({
//   labels,
//   selected,
//   setSelected,
//   dateRange,
//   setDateRange,
//   hasPickedDate,
//   setHasPickedDate,
// }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const wrapperRef = useRef<HTMLDivElement>(null);
//   const [tempRange, setTempRange] = useState<RangeType[]>([
//     {
//       startDate: undefined,
//       endDate: undefined,
//       key: "selection",
//     },
//   ]);

//   // Initialize tempRange when dateRange changes (for when component mounts or external changes)
//   useEffect(() => {
//     setTempRange(dateRange);
//   }, [dateRange]);

//   // Close on outside click
//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (
//         wrapperRef.current &&
//         !wrapperRef.current.contains(event.target as Node)
//       ) {
//         setIsOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   // Get display text for the date range
//   const getDisplayText = () => {
//     if (hasPickedDate && dateRange[0]?.startDate && dateRange[0]?.endDate) {
//       return `${format(dateRange[0].startDate, "dd/MM/yyyy")} - ${format(
//         dateRange[0].endDate,
//         "dd/MM/yyyy"
//       )}`;
//     }
//     return "Date Range";
//   };

//   // Handle date range change
//   const handleDateRangeChange = (item: any) => {
//     setTempRange([item.selection as RangeType]);
//   };

//   const handleApply = () => {
//     setDateRange(tempRange);
//     setHasPickedDate(true);
//     setIsOpen(false);
//   };

//   const handleReset = () => {
//     const emptyRange: RangeType = {
//       startDate: undefined,
//       endDate: undefined,
//       key: "selection",
//     };
//     setDateRange([emptyRange]);
//     setTempRange([emptyRange]);
//     setHasPickedDate(false);
//     setIsOpen(false);
//   };

//   return (
//     <div className="flex flex-col w-full gap-4 md:flex-row md:justify-between md:gap-0">
//       {/* Left Section */}
//       <div className="flex flex-col gap-1 sm:gap-2">
//         <h1 className="text-[#4A4A4A] text-[20px] sm:text-[22px] md:text-[24px] lg:text-[26px] xl:text-[28px] font-semibold font-dmsans">
//           Dashboard
//         </h1>
//         <p className="text-[#39823E] text-sm sm:text-base font-medium font-inter">
//           Dashboard
//         </p>
//       </div>

//       {/* Right Section */}
//       <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:gap-4">
//         {/* Filter Tabs */}
//         <ul className="flex items-center justify-start overflow-x-auto xs:w-full xxs:w-auto sm:justify-center sm:overflow-visible">
//           {labels.map((label, index) => {
//             const isSelected = label === selected;
//             const commonClasses =
//               "min-w-[60px] xs:w-full sm:w-[72px] h-[40px] sm:h-[47px] flex justify-center items-center cursor-pointer text-xs sm:text-sm font-medium font-inter";

//             let dynamicClass = "";
//             if (index === 0) {
//               dynamicClass = isSelected
//                 ? "bg-[#39823E] text-white rounded-l-lg"
//                 : "bg-[#F5F5F5] text-[#A4A4A4] rounded-l-lg";
//             } else if (index === labels.length - 1) {
//               dynamicClass = isSelected
//                 ? "bg-[#39823E] text-white rounded-r-lg"
//                 : "bg-[#F5F5F5] text-[#A4A4A4] rounded-r-lg";
//             } else {
//               dynamicClass = isSelected
//                 ? "bg-[#39823E] text-white"
//                 : "bg-[#F5F5F5] text-[#A4A4A4]";
//             }

//             return (
//               <li
//                 key={label}
//                 onClick={() => setSelected(label)}
//                 className={`${commonClasses} ${dynamicClass}`}
//               >
//                 {label}
//               </li>
//             );
//           })}
//         </ul>

//         {/* Calendar Range Picker Trigger */}
//         <div ref={wrapperRef} className="relative">
//           <div
//             onClick={() => setIsOpen(!isOpen)}
//             className="bg-[#4A4A4A] w-full xxs:w-[180px] h-[40px] sm:h-[47px] rounded-lg flex gap-2 items-center text-white cursor-pointer text-xs sm:text-sm font-medium font-inter px-3 sm:px-4"
//           >
//             <Image
//               src={calander}
//               className="w-4 h-4 sm:w-5 sm:h-5"
//               alt="calendar"
//             />
//             <span className="ml-2 truncate">{getDisplayText()}</span>
//           </div>

//           {/* Date Picker Panel */}
//           {isOpen && (
//             <div className="absolute z-40 p-4 mt-2 space-y-3 bg-white rounded-lg shadow-lg sm:right-0 sm:left-auto xs:left-0">
//               <DateRange
//                 editableDateInputs={true}
//                 onChange={handleDateRangeChange}
//                 moveRangeOnFirstSelection={false}
//                 ranges={tempRange}
//                 className="rounded-lg shadow"
//                 rangeColors={["#39823E"]}
//                 // Remove the shownDate prop to let DateRange handle its own state
//                 // Or only set it when we have a valid date
//                 {...(tempRange[0]?.startDate && { shownDate: tempRange[0].startDate })}
//               />

//               <div className="flex justify-end gap-2">
//                 <button
//                   onClick={handleReset}
//                   className="text-sm font-medium px-3 py-1.5 text-gray-600 bg-gray-200 rounded hover:bg-gray-300"
//                 >
//                   Reset
//                 </button>
//                 <button
//                   onClick={handleApply}
//                   className="text-sm font-medium px-3 py-1.5 text-white bg-[#39823E] rounded hover:bg-green-700"
//                 >
//                   Apply
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HeaderSection;