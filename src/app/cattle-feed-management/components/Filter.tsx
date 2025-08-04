"use client";

import React, { useState, useRef, useEffect } from "react";
import Select from "react-select";
import DatePicker from "react-datepicker";
import Image from "next/image";
import "react-datepicker/dist/react-datepicker.css";

// Sample icons (replace with your own paths)
import filterImg from "@/assets/filterImg.png";
import whiteDropDown from "@/assets/white-drop-down.png";
import FilterPortal from "./FilterPortal";
import RemoveUnderScore from "@/components/RemoveUnderScore";
import axiosInstance from "@/app/common/axiosInstance";

type OptionType = {
  value: string;
  label: string;
};

type FilterState = {
  selectedCows: OptionType[];
  selectedFeedNames: OptionType[];
  selectedSession: OptionType[];
  fromDate: Date | null;
  toDate: Date | null;
};

interface FilterProps {
  filterState: FilterState;
  onApplyFilters: (filters: FilterState) => void;
}

let stockNames: any[] = [];

const filterOptions = {
  cow: [
    { value: "COW", label: "Cow" },
    { value: "BUFFALO", label: "Buffalo" },
    { value: "GOAT", label: "Goat" },
  ],
  feedName: stockNames,
  session: [
    { value: "MORNING", label: "Morning" },
    { value: "AFTERNOON", label: "Afternoon" },
    { value: "EVENING", label: "Evening" },
  ],
};

const Filter: React.FC<FilterProps> = ({ filterState, onApplyFilters }) => {
  const [showFilters, setShowFilters] = useState(false);
  const filterTriggerRef = useRef<HTMLDivElement>(null);
  const [activeFilterCount, setActiveFilterCount] = useState(0);

  // Local state for temporary filters (only applied when clicking "Apply")
  const [tempFilters, setTempFilters] = useState<FilterState>(filterState);

  const filterRef = useRef<HTMLDivElement>(null);

  // Calculate active filters count based on actual applied filters
  useEffect(() => {
    const count =
      filterState.selectedCows.length +
      filterState.selectedFeedNames.length +
      filterState.selectedSession.length +
      (filterState.fromDate ? 1 : 0) +
      (filterState.toDate ? 1 : 0);
    setActiveFilterCount(count);
  }, [filterState]);

  // Update temp filters when filterState changes from parent
  useEffect(() => {
    setTempFilters(filterState);
  }, [filterState]);

  //Getting all the list of feed stock names
  const [feedNames, setFeedNames] = useState([]);

  useEffect(() => {
    axiosInstance
      .get("/api/dashboard/feed-stock/get-all-stock-names")
      .then((res) =>
        setFeedNames(res?.data?.allStockNames?.map((each: any) => each.name))
      )
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    stockNames = feedNames.map((item) => ({
      value: item,
      label: RemoveUnderScore(item),
    }));
    filterOptions.feedName = stockNames;
  }, [feedNames]);

  // Close filter when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        filterRef.current &&
        !filterRef.current.contains(event.target as Node)
      ) {
        setShowFilters(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleApplyFilters = () => {
    onApplyFilters(tempFilters);
    setShowFilters(false);
  };

  const handleClear = () => {
    const emptyFilters:any = {
      selectedCows: [],
      selectedFeedNames: [],
      selectedSession: [],
      fromDate: null,
      toDate: null,
    };
    setTempFilters(emptyFilters);
  };

  const handleCancel = () => {
    setTempFilters(filterState); // Reset to applied filters
    setShowFilters(false);
  };

  const updateTempFilters = (key: keyof FilterState, value: any) => {
    setTempFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  //   const customSelectStyles = {
  //     control: (provided: any, state: any) => ({
  //       ...provided,
  //       minHeight: "40px",
  //       border: "1px solid #d1d5db",
  //       borderRadius: "8px",
  //       "&:hover": {
  //         borderColor: "#39823E",
  //       },
  //       "&:focus-within": {
  //         borderColor: "#39823E",
  //         boxShadow: "0 0 0 3px rgba(57, 130, 62, 0.1)",
  //       },
  //     }),
  //     valueContainer: (provided: any) => ({
  //       ...provided,
  //       maxHeight: "80px",
  //       overflowY: "auto",
  //       padding: "2px 8px",
  //     }),
  //     multiValue: (provided: any) => ({
  //       ...provided,
  //       backgroundColor: "#f3f4f6",
  //       borderRadius: "4px",
  //       margin: "2px",
  //       maxWidth: "150px",
  //     }),
  //     multiValueLabel: (provided: any) => ({
  //       ...provided,
  //       color: "#374151",
  //       fontSize: "12px",
  //       padding: "2px 4px",
  //       whiteSpace: "nowrap",
  //       overflow: "hidden",
  //       textOverflow: "ellipsis",
  //     }),
  //     multiValueRemove: (provided: any) => ({
  //       ...provided,
  //       color: "#6b7280",
  //       "&:hover": {
  //         backgroundColor: "#ef4444",
  //         color: "white",
  //       },
  //     }),
  //     placeholder: (provided: any) => ({
  //       ...provided,
  //       fontSize: "14px",
  //       color: "#9ca3af",
  //     }),
  //     menu: (provided: any) => ({
  //       ...provided,
  //       zIndex: 9999,
  //     }),
  //   };

  const customSelectStyles = {
    control: (provided: any) => ({
      ...provided,
      minHeight: "40px",
      border: "1px solid #d1d5db",
      borderRadius: "8px",
      boxShadow: "none",
      "&:hover": { borderColor: "#39823E" },
    }),
    valueContainer: (provided: any) => ({
      ...provided,
      maxHeight: "80px",
      overflowY: "auto",
      flexWrap: "wrap",
      padding: "2px 8px",
    }),
    multiValue: (provided: any) => ({
      ...provided,
      backgroundColor: "#f3f4f6",
      borderRadius: "4px",
      margin: "2px",
      maxWidth: "100%",
    }),
    multiValueLabel: (provided: any) => ({
      ...provided,
      color: "#374151",
      fontSize: "12px",
      padding: "2px 4px",
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis",
    }),
    multiValueRemove: (provided: any) => ({
      ...provided,
      color: "#6b7280",
      "&:hover": {
        backgroundColor: "#ef4444",
        color: "white",
      },
    }),
    placeholder: (provided: any) => ({
      ...provided,
      fontSize: "14px",
      color: "#9ca3af",
    }),
    menu: (provided: any) => ({
      ...provided,
      zIndex: 9999,
    }),
  };

  // Updated filter dropdown content with responsive design
  return (
    <div className="relative inline-block w-full">
      {/* Filter Trigger Button */}
      <div
        ref={filterTriggerRef}
        onClick={() => setShowFilters((prev) => !prev)}
        className="flex items-center justify-between gap-4 rounded-lg py-[9px] px-2.5 bg-[#4A4A4A] cursor-pointer hover:bg-[#5A5A5A] transition-colors duration-200 relative min-w-[100px] h-[44px]"
      >
        <Image
          src={filterImg}
          alt="filter"
          width={20}
          className="h-auto xs:w-4 ssm:w-5"
        />
        <p className="text-sm font-[500] text-white xs:text-sm">
          Filter
        </p>
        {activeFilterCount > 0 && (
          <span
            className="absolute -top-2 -right-2 bg-[#39823E] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center
                         xs:w-4 xs:h-4 xs:text-[10px] xs:-top-1 xs:-right-1
                         ssm:w-5 ssm:h-5 ssm:text-xs"
          >
            {activeFilterCount}
          </span>
        )}
        <Image
          src={whiteDropDown}
          alt="dropdown"
          width={20}
          className={`h-auto transition-transform duration-200 xs:w-4 ssm:w-5 ${
            showFilters ? "rotate-180" : ""
          }`}
        />
      </div>

      {/* Filter Dropdown */}
      {showFilters && (
        <FilterPortal
          isOpen={showFilters}
          onClose={() => setShowFilters(false)}
          triggerRef={filterTriggerRef}
        >
          <div className="overflow-hidden bg-white border-gray-200 rounded-lg shadow-lg md:rounded-t-2xl max-h-[60vh] overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 z-10 p-3 bg-white border-b border-gray-200 xs:p-4 ssm:p-5 md:p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-gray-800 xs:text-lg ssm:text-lg md:text-lg">
                  Filter Options
                </h3>
                <button
                  onClick={handleCancel}
                  className="p-1 text-gray-400 hover:text-gray-600"
                >
                  <svg
                    className="w-5 h-5 xs:w-4 xs:h-4 ssm:w-5 ssm:h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Form Body */}
            <div
              className="flex-1 overflow-y-auto
                          p-3 xs:p-4 ssm:p-5 md:p-6
                          max-h-[50vh] xs:max-h-[60vh] ssm:max-h-[65vh] md:max-h-[400px]"
            >
              <div className="space-y-4 xs:space-y-5 ssm:space-y-6 md:space-y-6">
                {/* Animal Type */}
                <div>
                  <label
                    className="block mb-2 text-sm font-medium text-gray-700
                                xs:text-xs xs:mb-1.5
                                ssm:text-sm ssm:mb-2"
                  >
                    Animal Type
                  </label>
                  <Select
                    isMulti
                    options={filterOptions.cow}
                    value={tempFilters.selectedCows}
                    onChange={(selected) =>
                      updateTempFilters(
                        "selectedCows",
                        selected as OptionType[]
                      )
                    }
                    classNamePrefix="select"
                    styles={{
                      ...customSelectStyles,
                      menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                      control: (base, state) => ({
                        ...base,
                        fontSize: window.innerWidth < 375 ? "14px" : "16px",
                        minHeight: window.innerWidth < 375 ? "36px" : "40px",
                        borderColor: state.isFocused ? "#39823E" : "#d1d5db",
                        "&:hover": {
                          borderColor: "#39823E",
                        },
                      }),
                    }}
                    menuPortalTarget={
                      typeof window !== "undefined" ? document.body : null
                    }
                    placeholder="Choose animal types..."
                    closeMenuOnSelect={false}
                    hideSelectedOptions={false}
                  />
                </div>

                {/* Breeds */}
                <div>
                  <label
                    className="block mb-2 text-sm font-medium text-gray-700
                                xs:text-xs xs:mb-1.5
                                ssm:text-sm ssm:mb-2"
                  >
                    Feed Names
                  </label>
                  <Select
                    isMulti
                    options={filterOptions.feedName}
                    value={tempFilters.selectedFeedNames}
                    onChange={(selected) =>
                      updateTempFilters(
                        "selectedFeedNames",
                        selected as OptionType[]
                      )
                    }
                    classNamePrefix="select"
                    styles={{
                      ...customSelectStyles,
                      menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                      control: (base, state) => ({
                        ...base,
                        fontSize: window.innerWidth < 375 ? "14px" : "16px",
                        minHeight: window.innerWidth < 375 ? "36px" : "40px",
                        borderColor: state.isFocused ? "#39823E" : "#d1d5db",
                        "&:hover": {
                          borderColor: "#39823E",
                        },
                      }),
                    }}
                    menuPortalTarget={
                      typeof window !== "undefined" ? document.body : null
                    }
                    placeholder="Choose feed name..."
                    closeMenuOnSelect={false}
                    hideSelectedOptions={false}
                  />
                </div>

                {/* Session */}
                <div>
                  <label
                    className="block mb-2 text-sm font-medium text-gray-700
                                xs:text-xs xs:mb-1.5
                                ssm:text-sm ssm:mb-2"
                  >
                    Session
                  </label>
                  <Select
                    isMulti
                    options={filterOptions.session}
                    value={tempFilters.selectedSession}
                    onChange={(selected) =>
                      updateTempFilters(
                        "selectedSession",
                        selected as OptionType[]
                      )
                    }
                    classNamePrefix="select"
                    styles={{
                      ...customSelectStyles,
                      menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                      control: (base, state) => ({
                        ...base,
                        fontSize: window.innerWidth < 375 ? "14px" : "16px",
                        minHeight: window.innerWidth < 375 ? "36px" : "40px",
                        borderColor: state.isFocused ? "#39823E" : "#d1d5db",
                        "&:hover": {
                          borderColor: "#39823E",
                        },
                      }),
                    }}
                    menuPortalTarget={
                      typeof window !== "undefined" ? document.body : null
                    }
                    placeholder="Choose health status..."
                    closeMenuOnSelect={false}
                    hideSelectedOptions={false}
                  />
                </div>

                {/* Date Range */}
                <div>
                  <label
                    className="block mb-2 text-sm font-medium text-gray-700
                                xs:text-xs xs:mb-1.5
                                ssm:text-sm ssm:mb-2"
                  >
                    Date Range
                  </label>
                  <div className="flex flex-col gap-2 ssm:gap-3 md:flex-row md:gap-2">
                    <DatePicker
                      selected={tempFilters.fromDate}
                      onChange={(date) => updateTempFilters("fromDate", date)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#39823E]
                              xs:px-2 xs:py-1.5 xs:text-sm xs:rounded-md
                              ssm:px-3 ssm:py-2 ssm:text-base ssm:rounded-lg
                              text-gray-800"
                      placeholderText="From Date"
                      dateFormat="yyyy-MM-dd"
                      maxDate={tempFilters.toDate || new Date()}
                    />
                    <DatePicker
                      selected={tempFilters.toDate}
                      onChange={(date) => updateTempFilters("toDate", date)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#39823E]
                              xs:px-2 xs:py-1.5 xs:text-sm xs:rounded-md
                              ssm:px-3 ssm:py-2 ssm:text-base ssm:rounded-lg
                              text-gray-800"
                      placeholderText="To Date"
                      dateFormat="yyyy-MM-dd"
                      minDate={tempFilters.fromDate || undefined}
                      maxDate={new Date()}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 p-3 bg-white border-t border-gray-200 xs:p-4 ssm:p-5 md:p-6">
              <div className="flex flex-col gap-3 xs:gap-2 xs:flex-col ssm:gap-3 ssm:flex-col md:flex-row md:items-center md:justify-between md:gap-4">
                <button
                  onClick={handleClear}
                  className="w-full px-4 py-2 text-sm text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors
                          xs:py-1.5 xs:text-xs xs:rounded-md
                          ssm:py-2 ssm:text-sm ssm:rounded-lg
                          md:w-auto"
                >
                  Clear All
                </button>
                <div className="flex flex-col w-full gap-2 xs:flex-col xs:gap-2 ssm:flex-row ssm:gap-3 md:flex-row md:w-auto md:gap-3">
                  <button
                    onClick={handleCancel}
                    className="w-full px-4 py-2 text-sm text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors
                            xs:py-1.5 xs:text-xs xs:rounded-md
                            ssm:py-2 ssm:text-sm ssm:rounded-lg
                            md:w-auto"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleApplyFilters}
                    className="w-full px-6 py-2 text-sm text-white bg-[#39823E] rounded-lg hover:bg-[#2d6b32] transition-colors
                            xs:py-1.5 xs:text-xs xs:px-4 xs:rounded-md
                            ssm:py-2 ssm:text-sm ssm:px-6 ssm:rounded-lg
                            md:w-auto"
                  >
                    Apply Filters
                  </button>
                </div>
              </div>
            </div>
          </div>
        </FilterPortal>
      )}
    </div>
  );
};

export default Filter;
