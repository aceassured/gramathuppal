"use client";

import sortByImg from "@/assets/sortByImg.png";
import Image from "next/image";
import dropDown from "@/assets/sortDropDown.png";
import filterImg from "@/assets/filterImg.png";
import arrow from "@/assets/cattle-dashboard-arrow.png";
import { useEffect, useState, useRef } from "react";
import rowDataArrow from "@/assets/row-data-arrow.png";
import { format, parseISO } from "date-fns";
import lowerExceptFirst from "../common/lowerExceptFirst";
import { useRouter } from "next/navigation";
import rightClick from "@/assets/pagination-right.png";
import leftClick from "@/assets/pagination-left.png";
import search from "@/assets/search.png";
import whiteDropDown from "@/assets/white-drop-down.png";
import whitePlus from "@/assets/white-plus.png";
import AddFeedStockRecord from "./components/AddFeedStock";
import ShowHistory from "./components/ShowHistory";
import AddVaccinationStockRecord from "./components/AddVaccinationRecord";
import Skeleton from "react-loading-skeleton";
import Select from "react-select";
import Filter from "./components/Filter";
import axiosInstance from "../common/axiosInstance";
import FormatDate from "@/components/FormatedDate";

type OptionType = {
  value: string;
  label: string;
};

// Filter state type
type FilterState = {
  selectedCows: OptionType[];
  fromDate: Date | null;
  toDate: Date | null;
};

const filterOptions = ["KG", "PIECES", "PACKETS"];

const AllFeedStockRecords = () => {
  const API_URI = process.env.NEXT_PUBLIC_BACKEND_API_URI;

  const [feedOverview, setFeedOverview] = useState({}) as any;

  const [allRecords, setAllRecords] = useState([]);
  const [showAddMilk, setShowAddMilk] = useState(false);
  const [showFeedHistory, setShowFeedHistory] = useState(false);
  const [feedId, setFeedId] = useState("");
  const [sortByValue, setSortByValue] = useState("");
  const [searchValue, setSearchValue] = useState("");

  const [skeletonTableLoader, setSkeletonTableLoader] = useState(true);

  // sortBy and filter options
  const selectRef = useRef<HTMLSelectElement>(null);
  const filterSelectRef = useRef<HTMLSelectElement>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const [filterState, setFilterState] = useState<FilterState>({
    selectedCows: [],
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

  const handleLabelClick = () => {
    // Try to trigger click/focus
    if (selectRef.current) {
      selectRef.current.focus(); // triggers focus
      selectRef.current.click(); // helps on some browsers like Safari
    }
  };

  const handleFilterClick = () => {
    if (filterSelectRef.current) {
      filterSelectRef.current.focus();
      filterSelectRef.current.click();
    }
  };

  const handleApplyFilters = (newFilterState: FilterState) => {
    console.log("New filter state:", newFilterState);
    setFilterState(newFilterState);
    setPage(1);
  };

  const router = useRouter();

  const [page, setPage] = useState(1);
  const pageSize = 25;

  const getStartEntry = () => {
    return (page - 1) * pageSize + 1;
  };

  const getPaginationRange = () => {
    const delta = 1;
    const total = feedOverview?.totalPages || 1;

    // Full range from 1 to total
    const allPages = Array.from({ length: total }, (_, i) => i + 1);

    // Filter to include: first, last, current ± delta
    const visiblePages = allPages.filter(
      (i) => i === 1 || i === total || (i >= page - delta && i <= page + delta)
    );

    // Remove duplicates and sort
    return Array.from(new Set(visiblePages)).sort((a, b) => a - b);
  };

  const fetchAllMilkRecords = () => {
    axiosInstance
      .get(`/api/dashboard/feed-stock/all-records/${page}`)
      .then((res) => {
        setFeedOverview(res?.data?.allStockData);
        setAllRecords(res?.data?.allStockData?.allRecords);
      })
      .catch((err) => console.log(err))
      .finally(() => setSkeletonTableLoader(false));
  };

  useEffect(() => {
    fetchAllMilkRecords();
  }, [page]);

  // Handling the sortby , filter and search along with pagination

  useEffect(() => {
    setPage(1);
    setSkeletonTableLoader(true);
  }, [sortByValue, filterState, searchValue]); // changing the page number to after every value changes

  const fetchSortData = () => {
    axiosInstance
      .get(
        `/api/dashboard/feed-stock/all-records/${page}?sortBy=${sortByValue}`
      )
      .then((res) => {
        setFeedOverview(res?.data?.allStockData);
        setAllRecords(res?.data?.allStockData?.allRecords);
      })
      .catch((err) => console.log(err))
      .finally(() => setSkeletonTableLoader(false));
  };

  const buildFilterQuery = () => {
    const params = new URLSearchParams();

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
    return params.toString();
  };

  const fetchFilterData = () => {
    const queryParams = buildFilterQuery();
    console.log(queryParams);
    axiosInstance
      .get(
        `/api/dashboard/feed-stock/all-records/${page}${
          queryParams ? `?${queryParams}` : ""
        }`
      )
      .then((res) => {
        console.log(res);
        setFeedOverview(res?.data?.allStockData);
        setAllRecords(res?.data?.allStockData?.allRecords);
      })
      .catch((err) => console.log(err))
      .finally(() => setSkeletonTableLoader(false));
  };

  const fetchSearchedData = () => {
    axiosInstance
      .get(
        `/api/dashboard/feed-stock/all-records/${page}?search=${searchValue}`
      )
      .then((res) => {
        setFeedOverview(res?.data?.allStockData);
        setAllRecords(res?.data?.allStockData?.allRecords);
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
    <div className="relative rounded-[20px] bg-white py-6 overflow-hidden">
      <div className="flex flex-col items-start justify-between gap-4 mx-4 xl:items-end xl:flex-row xl:gap-0 xl:mx-8">
        <div>
          <h1 className="font-dmSans text-[20px] xxs:text-[24px] ssm:text-[28px] text-[#4A4A4A] font-[600]">
            Feed Stock Management
          </h1>
          <div className="overflow-x-auto">
            <div className="flex items-center gap-2">
              <p className="text-[#A4A4A4] text-[14px] xxs:text-[16px] font-[500]">
                Dashboard
              </p>
              <Image src={arrow} alt="arrow" className="w-4 h-auto" />
              <p className="text-primary text-[14px] xxs:text-[16px] font-[500] text-nowrap">
                Feed Stock Management
              </p>
            </div>
          </div>
        </div>
        <div className="grid items-end grid-cols-2 md:flex md:gap-3 gap-x-3 gap-y-3 four-filter-options">
          {/* search option */}
          <div className="border border-para flex gap-2 items-center rounded-lg py-0.5 px-2 justify-between w-full">
            <input
              type="text"
              placeholder="Search name"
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
              className="border border-[#9CA3AF] h-[42px] flex gap-2 items-center rounded-lg py-[9px] px-2.5 justify-between cursor-pointer hover:border-[#6B7280] transition-colors duration-200 min-w-[140px]"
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
          <div className="w-full h-[42px]">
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
            <p className="text-sm text-white font-[500]">Add Feed Stock</p>
          </div>
        </div>
      </div>

      {/* Cattle Table */}
      <div className="mt-6 overflow-x-auto">
        <div className="min-w-[900px] w-full">
          {/* Heading row */}
          <div className="grid grid-cols-[3fr_2fr_3fr_3fr_3fr_4fr_1fr] bg-[#F1F6F2] py-3 text-heading text-[16px] whitespace-nowrap rounded-2xl mx-4 gap-3 font-[500] px-4">
            <p className="truncate" title="Stock Name">
              Stock Name
            </p>
            <p className="truncate" title="Quantity">
              Quantity
            </p>
            <p className="truncate" title="Last Updated Date">
              Last Updated Date
            </p>
            <p className="truncate" title="Inventory Unit">
              Inventory Unit
            </p>
            <p className="truncate" title="Existing Stock">
              Existing Stock
            </p>
            <p className="truncate" title="Notes">
              Notes
            </p>
            <p></p>
          </div>

          {/* Data row */}
          <div className="max-h-[455px] lg:max-h-[250px] llg:max-h-[312px] xl:max-h-[400px] xll:max-h-[550px] overflow-y-auto">
            {skeletonTableLoader
              ? Array.from({ length: 5 }).map((_, idx) => (
                  <div key={idx}>
                    <div className="grid grid-cols-[3fr_2fr_3fr_3fr_3fr_4fr_1fr] py-3 text-[#4A4A4A] text-[14px] whitespace-nowrap items-center mx-4 gap-3 px-4">
                      <p>
                        <Skeleton height={20} width={150} />
                      </p>
                      <p>
                        <Skeleton height={20} width={50} />
                      </p>
                      <p>
                        <Skeleton height={20} width={100} />
                      </p>
                      <p>
                        <Skeleton height={20} width={80} />
                      </p>
                      <p>
                        <Skeleton height={20} width={50} />
                      </p>
                      <p>
                        <Skeleton height={20} width={350} />
                      </p>
                      <div className="flex justify-center">
                        <Skeleton circle width={28} height={28} />
                      </div>
                    </div>
                    <div className="w-full">
                      <hr className="border rounded-lg border-para opacity-20" />
                    </div>
                  </div>
                ))
              : allRecords?.length > 0 &&
                allRecords?.map((eachRecord: any) => {
                  return (
                    <div key={eachRecord.id}>
                      <div
                        className="grid grid-cols-[3fr_2fr_3fr_3fr_3fr_4fr_1fr] py-3 text-[#4A4A4A] text-[14px] whitespace-nowrap items-center mx-4 gap-3 px-4"
                        key={eachRecord.id}
                      >
                        <p
                          className="text-[#4A4A4A] truncate"
                          title={eachRecord?.name}
                        >
                          {eachRecord?.name}
                        </p>
                        {/* <p className="text-[#4A4A4A] ">
                          {format(parseISO(eachRecord.date), "MMM dd, yyyy")}
                        </p> */}
                        <p
                          className="text-[#4A4A4A] truncate"
                          title={eachRecord?.quantity}
                        >
                          {eachRecord?.quantity}
                        </p>
                        <p
                          className="text-[#4A4A4A] truncate"
                          title={format(
                            parseISO(eachRecord.date),
                            "MMM dd, yyyy"
                          )}
                        >
                          {format(parseISO(eachRecord.date), "MMM dd, yyyy")}
                        </p>

                        <p
                          className="text-[#4A4A4A] truncate"
                          title={eachRecord?.unit}
                        >
                          {eachRecord?.unit}
                        </p>

                        <p
                          className="text-[#4A4A4A] truncate"
                          title={eachRecord?.quantity}
                        >
                          {eachRecord?.quantity}
                        </p>

                        <p
                          className="text-[#4A4A4A] truncate"
                          title={eachRecord?.notes}
                        >
                          {eachRecord?.notes}
                        </p>

                        <div
                          className="flex justify-center"
                          onClick={() => {
                            setShowFeedHistory(true);
                            setFeedId(eachRecord?.id);
                          }}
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
                  );
                })}
          </div>
        </div>
      </div>

      {/*  Pagination */}
      <div className="flex flex-col items-center justify-between gap-2 mx-4 mt-3 sm:flex-row">
        <p className="text-sm">
          Showing {getStartEntry()} to {pageSize * page} of{" "}
          {feedOverview?.totalRecordsCount} entries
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
                  : "bg-white text-black"
              }`}
            >
              {eachPage}
            </button>
          ))}

          <button
            onClick={() => setPage(page + 1)}
            className="cursor-pointer border-para rounded-[8px] border px-2 py-1 disabled:cursor-auto"
            disabled={page === feedOverview?.totalPages}
          >
            <Image src={rightClick} alt="left" className="w-[8px] h-auto" />
          </button>
        </div>
      </div>

      {/* pop over */}

      {showAddMilk && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-xl max-w-4xl xxl:w-[40%] xl:w-[45%] md:w-[55%] sm:w-[75%] w-[90%]  overflow-hidden sm:p-10 p-6">
            <AddFeedStockRecord
              onAddMilk={() => setShowAddMilk(false)}
              fetchAllMilkRecords={() => fetchAllMilkRecords()}
            />
          </div>
        </div>
      )}

      {showFeedHistory && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-xl max-w-4xl xxl:w-[50%] xl:w-[55%] md:w-[55%] sm:w-[75%] w-[90%]  overflow-hidden">
            <ShowHistory
              onFeedClose={() => setShowFeedHistory(false)}
              id={Number(feedId)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default AllFeedStockRecords;
