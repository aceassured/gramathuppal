"use client";

import sortByImg from "@/assets/sortByImg.png";
import Image from "next/image";
import dropDown from "@/assets/sortDropDown.png";
import filterImg from "@/assets/filterImg.png";
import arrow from "@/assets/cattle-dashboard-arrow.png";
import { useEffect, useState, useRef, useCallback } from "react";
import rowDataArrow from "@/assets/row-data-arrow.png";
import { format, parseISO } from "date-fns";
import lowerExceptFirst from "@/app/common/lowerExceptFirst";
import { useRouter } from "next/navigation";
import rightClick from "@/assets/pagination-right.png";
import leftClick from "@/assets/pagination-left.png";
import search from "@/assets/search.png";
import whiteDropDown from "@/assets/white-drop-down.png";
import whitePlus from "@/assets/white-plus.png";
import AddMilkRecord from "../components/AddMilkRecord";
import ClientLayout from "@/app/ClientLayout";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Select from "react-select";
import Filter from "./components/Filter";
import axiosInstance from "@/app/common/axiosInstance";
import FormatDate from "@/components/FormatedDate";

type OptionType = {
  value: string;
  label: string;
};

// Filter state type
type FilterState = {
  selectedCows: OptionType[];
  selectedHealth: OptionType[];
  fromDate: Date | null;
  toDate: Date | null;
};

const types = ["COW", "BUFFALO", "GOAT"];

const AllMilkRecords = () => {
  const [milkOverview, setMilkOverview] = useState({}) as any;

  const [allRecords, setAllRecords] = useState([]);
  const [showAddMilk, setShowAddMilk] = useState(false);
  const [sortByValue, setSortByValue] = useState("");
  const [searchValue, setSearchValue] = useState("");

  const [skeletonTableLoader, setSkeletonTableLoader] = useState(true);

  const filterSelectRef = useRef<HTMLSelectElement>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const selectRef = useRef<HTMLSelectElement>(null);

  const [filterState, setFilterState] = useState<FilterState>({
    selectedCows: [],
    selectedHealth: [],
    fromDate: null,
    toDate: null,
  });

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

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

  const fetchingAllMilkRecords = () => {
    axiosInstance
      .get(`/api/dashboard/milk/all-milk-records/${page}`)
      .then((res) => {
        setMilkOverview(res?.data?.milkOverview);
        setAllRecords(res?.data?.milkOverview?.allRecords);
      })
      .catch((err) => console.log(err))
      .finally(() => {
        setSkeletonTableLoader(false); // ✅ hide skeleton regardless of success or error
      });
  };

  useEffect(() => {
    fetchingAllMilkRecords();
    setSkeletonTableLoader(true);
  }, [page]);

  // Handling the sortby , filter and search along with pagination

  useEffect(() => {
    setPage(1);
    setSkeletonTableLoader(true);
  }, [sortByValue, filterState, searchValue]);

  const fetchSortData = () => {
    axiosInstance
      .get(`/api/dashboard/milk/all-milk-records/${page}?sortBy=${sortByValue}`)
      .then((res) => {
        setMilkOverview(res?.data?.milkOverview);
        setAllRecords(res?.data?.milkOverview?.allRecords);
      })
      .catch((err) => console.log(err))
      .finally(() => setSkeletonTableLoader(false));
  };

  //extracting all the filter values from the filterState state
  const buildFilterQuery = () => {
    const params = new URLSearchParams();

    if (sortByValue) {
      params.append("sortBy", sortByValue);
    }

    if (filterState.fromDate) {
      params.append("fromDate", FormatDate(filterState.fromDate));
    }
    if (filterState.toDate) {
      params.append("toDate", FormatDate(filterState.toDate));
    }

    if (filterState.selectedCows.length > 0) {
      const cowValues = filterState.selectedCows
        .map((cow) => cow.value.toUpperCase())
        .join(",");
      params.append("filter", cowValues); // 1st filter param
    }

    // Append health status filter
    if (filterState.selectedHealth.length > 0) {
      const healthValues = filterState.selectedHealth
        .map((health) => health.value)
        .join(",");
      params.append("filter", healthValues); // 2nd filter param
    }

    return params.toString();
  };

  const fetchFilterData = () => {
    const queryParams = buildFilterQuery();
    axiosInstance
      .get(
        `/api/dashboard/milk/all-milk-records/${page}${
          queryParams ? `?${queryParams}` : ""
        }`
      )
      .then((res) => {
        console.log(res);
        setMilkOverview(res?.data?.milkOverview);
        setAllRecords(res?.data?.milkOverview?.allRecords);
      })
      .catch((err) => console.log(err))
      .finally(() => setSkeletonTableLoader(false));
  };

  const fetchSearchedData = () => {
    axiosInstance
      .get(`/api/dashboard/milk/all-milk-records/${page}?search=${searchValue}`)
      .then((res) => {
        setMilkOverview(res?.data?.milkOverview);
        setAllRecords(res?.data?.milkOverview?.allRecords);
      })
      .catch((err) => console.log(err))
      .finally(() => setSkeletonTableLoader(false));
  };

  useEffect(() => {
    fetchSortData();
  }, [page, sortByValue]);

  useEffect(() => {
    fetchFilterData();
  }, [page, filterState]);

  useEffect(() => {
    fetchSearchedData();
  }, [page, searchValue]);

  const handleApplyFilters = (newFilterState: FilterState) => {
    console.log("New filter state:", newFilterState);
    setFilterState(newFilterState);
    setPage(1);
  };

  const sortOptions = [
    { value: "name-asc", label: "Name (A-Z)" },
    { value: "name-desc", label: "Name (Z-A)" },
    { value: "newest", label: "Recently Added" },
    { value: "oldest", label: "Oldest Added" },
  ];

  const selectedOption = sortOptions.find((opt) => opt.value === sortByValue);

  const customStyles = {
    control: () => ({}), // Hide default control
    menu: (base: any) => ({
      ...base,
      marginTop: "0px",
      zIndex: 50,
      position: "absolute",
      minWidth: "160px",
    }),
    option: (base: any, state: any) => ({
      ...base,
      backgroundColor: state.isSelected
        ? "#2563eb" // selected bg
        : state.isFocused
        ? "#e0e7ff" // focused bg
        : "white",
      color: state.isSelected ? "#F5F5F5" : "#1f2937", // selected/focused text
      cursor: "pointer",
      fontSize: "14px",
      padding: "8px 12px",
    }),
    singleValue: () => ({}), // Hide selected value
    placeholder: () => ({}), // Hide placeholder
    indicatorsContainer: () => ({}),
    dropdownIndicator: () => ({}),
    valueContainer: () => ({}),
    input: () => ({}),
  };

  return (
    <div className="relative rounded-[20px] bg-white py-6 overflow-hidden lg:mr-2">
      <div className="flex flex-col items-start justify-between gap-4 mx-4 xl:items-end xl:flex-row xl:gap-0 xl:mx-8">
        <div>
          <h1 className="font-dmSans text-[18px] xxs:text-[28px] text-[#4A4A4A] font-[600]">
            Milk Production Record
          </h1>
          <div className="overflow-x-auto">
            <div className="flex items-center gap-2">
              <p
                className="text-[#A4A4A4] text-[14px] xxs:text-[16px] font-[500] hover:text-primary cursor-pointer"
                onClick={() => router.push("/milk-production")}
              >
                Dashboard
              </p>
              <Image src={arrow} alt="arrow" className="w-4 h-auto" />
              <p className="text-primary text-[14px] xxs:text-[16px] font-[500] text-nowrap">
                Milk Production Record
              </p>
            </div>
          </div>
        </div>
        <div className="grid items-end w-full grid-cols-2 md:flex md:gap-3 gap-x-3 gap-y-3 ssm:w-fit four-filter-options">
          {/* search option */}
          <div className="border border-para flex gap-2 items-center rounded-lg py-[1px] px-2 justify-between w-full">
            <input
              type="text"
              placeholder="Search ID"
              className="w-full text-sm border-none text-para"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />
            <Image
              src={search}
              alt="sort-image"
              width={18}
              className="h-auto"
            />
          </div>

          <div className="relative inline-block w-full" ref={wrapperRef}>
            {/* Custom trigger */}
            <div
              onClick={() => setMenuOpen((prev) => !prev)}
              className="border border-[#9CA3AF] flex gap-2 items-center rounded-lg py-[9px] px-2.5 justify-between cursor-pointer hover:border-[#6B7280] transition-colors duration-200 min-w-[140px]"
            >
              <Image src={sortByImg} alt="sort" width={20} height={20} />
              <p className="font-medium text-sm text-[#6B7280] whitespace-nowrap">
                Sort By
              </p>
              <Image src={dropDown} alt="dropdown" width={20} height={20} />
            </div>

            {/* Hidden select with only dropdown menu */}
            <div className="absolute left-0 top-full">
              <Select
                options={sortOptions}
                value={selectedOption}
                onChange={(selected) => {
                  setSortByValue(selected?.value || "");
                  setMenuOpen(false);
                }}
                menuIsOpen={menuOpen}
                onMenuClose={() => setMenuOpen(false)}
                styles={customStyles}
                isSearchable={false}
                components={{ Control: () => null }}
              />
            </div>
          </div>

          {/* Filter */}
          <div className="w-full">
            <Filter
              filterState={filterState}
              onApplyFilters={handleApplyFilters}
            />
          </div>

          {/* add milk record */}
          <div
            className=" bg-primary cursor-pointer flex gap-2 items-center rounded-lg py-[11px] px-3.5 justify-center w-full"
            onClick={() => setShowAddMilk(true)}
          >
            <Image src={whitePlus} alt="add" className="w-[20px] h-auto" />
            <p className="text-sm text-white font-[500]">Add Milk Record</p>
          </div>
        </div>
      </div>

      {/* Cattle Table */}
      <div className="mt-6 overflow-x-auto">
        <div className="min-w-[900px] w-full">
          {/* Heading row */}
          <div className="grid grid-cols-[2fr_3fr_4fr_4fr_3fr_4fr_3fr_3fr_2fr] bg-[#F1F6F2] py-3 text-heading text-[16px] whitespace-nowrap rounded-2xl mx-4 gap-3 font-[500]">
            <p></p>
            <p className="truncate" title="Cattle type">
              Cattle Type
            </p>
            <p className="truncate" title="Cattle ID">
              Cattle ID
            </p>
            <p className="truncate" title="Date">
              Date
            </p>
            <p className="truncate" title="Morning Milk">
              Morning Milk
            </p>
            <p className="truncate" title="Afternoon Milk">
              Afternoon Milk
            </p>
            <p className="truncate" title="Evening Milk">
              Evening Milk
            </p>
            <p className="truncate" title="Milk Grade">
              Milk Grade
            </p>
            <p></p>
          </div>

          {/* Data row */}
          <div className="max-h-[550px] overflow-y-auto">
            {skeletonTableLoader ? (
              [...Array(8)].map((_, index) => (
                <div key={index}>
                  <div className="grid grid-cols-[2fr_3fr_4fr_4fr_3fr_4fr_3fr_3fr_2fr] py-3 mx-6 gap-3">
                    {/* Profile Image Skeleton */}
                    <div className="flex items-center justify-start">
                      <Skeleton circle width={40} height={40} />
                    </div>

                    {/* Cattle Type */}
                    <div>
                      <Skeleton width={70} height={16} />
                    </div>

                    {/* Cattle ID */}
                    <div>
                      <Skeleton width={60} height={16} />
                    </div>

                    {/* Date */}
                    <div>
                      <Skeleton width={80} height={16} />
                    </div>

                    {/* Morning Milk */}
                    <div>
                      <Skeleton width={60} height={16} />
                    </div>

                    {/* Afternoon Milk */}
                    <div>
                      <Skeleton width={60} height={16} />
                    </div>

                    {/* Evening Milk */}
                    <div>
                      <Skeleton width={60} height={16} />
                    </div>

                    {/* Milk Grade */}
                    <div>
                      <Skeleton width={40} height={16} />
                    </div>

                    {/* Arrow Button */}
                    <div className="flex justify-center">
                      <Skeleton circle width={32} height={32} />
                    </div>
                  </div>
                  <div className="w-full">
                    <hr className="mx-6 border rounded-lg border-para opacity-20" />
                  </div>
                </div>
              ))
            ) : allRecords?.length > 0 ? (
              allRecords.map((eachRecord: any) => (
                <div key={eachRecord.id}>
                  <div className="grid grid-cols-[2fr_3fr_4fr_4fr_3fr_4fr_3fr_3fr_2fr] py-3 text-[#4A4A4A] text-[14px] whitespace-nowrap items-center mx-6 gap-3">
                    <div className="w-10 h-10 rounded-[50%] overflow-hidden flex object-cover">
                      <Image
                        src={eachRecord?.cattle?.image1}
                        width={100}
                        height={100}
                        alt="image1"
                        className="object-cover rounded-[50%]"
                      />
                    </div>

                    <p
                      className="truncate "
                      title={lowerExceptFirst(eachRecord?.cattle?.type)}
                    >
                      {lowerExceptFirst(eachRecord?.cattle?.type)}
                    </p>
                    <p
                      className="truncate "
                      title={`#${eachRecord?.cattle?.cattleName}`}
                    >
                      {"#" + eachRecord?.cattle?.cattleName}
                    </p>
                    <p
                      className="truncate "
                      title={format(parseISO(eachRecord.date), "MMM dd, yyyy")}
                    >
                      {format(parseISO(eachRecord.date), "MMM dd, yyyy")}
                    </p>
                    <p
                      className="px-2 truncate"
                      title={lowerExceptFirst(eachRecord.morningMilk)}
                    >
                      {lowerExceptFirst(eachRecord.morningMilk)}
                    </p>
                    <p
                      className="px-2 truncate"
                      title={lowerExceptFirst(eachRecord.afternoonMilk)}
                    >
                      {lowerExceptFirst(eachRecord.afternoonMilk)}
                    </p>
                    <p className="px-2 truncate" title={eachRecord.eveningMilk}>
                      {eachRecord.eveningMilk}
                    </p>
                    <p className="px-2 truncate" title={eachRecord.milkGrade}>
                      {eachRecord.milkGrade}
                    </p>

                    <div
                      className="flex justify-center"
                      onClick={() =>
                        router.push(
                          `/milk-production/${eachRecord?.cattle?.cattleName}`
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
                    <hr className="mx-6 border rounded-lg border-para opacity-20" />
                  </div>
                </div>
              ))
            ) : (
              <p className="mt-4 text-sm text-center text-gray-500">
                No records found.
              </p>
            )}
          </div>
        </div>
      </div>

      {/*  Pagination */}
      <div className="flex flex-col items-center justify-between gap-2 mx-4 mt-3 sm:flex-row">
        <p className="text-sm">
          Showing {getStartEntry()} to {pageSize * page} of{" "}
          {milkOverview?.totalRecordsCount} entries
        </p>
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
                  : "bg-white border border-para text-black"
              }`}
            >
              {eachPage}
            </button>
          ))}

          <button
            onClick={() => setPage(page + 1)}
            className="cursor-pointer border-para rounded-[8px] border px-2 py-1 disabled:cursor-auto"
            disabled={page === milkOverview?.totalPages}
          >
            <Image src={rightClick} alt="left" className="w-[8px] h-auto" />
          </button>
        </div>
      </div>

      {/* pop over */}

      {showAddMilk && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-xl max-w-4xl xxl:w-[50%] xl:w-[55%] md:w-[55%] sm:w-[75%] w-[90%]  overflow-hidden sm:p-10 p-6">
            <AddMilkRecord
              onAddMilk={() => setShowAddMilk(false)}
              fetchAllMilkRecords={() => fetchingAllMilkRecords()}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default AllMilkRecords;
