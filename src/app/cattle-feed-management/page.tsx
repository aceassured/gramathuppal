"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import rowDataArrow from "@/assets/row-data-arrow.png";
import { format, parseISO, set } from "date-fns";
import { useRouter } from "next/navigation";
import rightClick from "@/assets/pagination-right.png";
import leftClick from "@/assets/pagination-left.png";
import whitePlus from "@/assets/white-plus.png";
import arrow from "@/assets/cattle-dashboard-arrow.png";
import lowerExceptFirst from "@/app/common/lowerExceptFirst";
import sortByImg from "@/assets/sortByImg.png";
import dropDown from "@/assets/sortDropDown.png";
import filterImg from "@/assets/filterImg.png";
import search from "@/assets/search.png";
import whiteDropDown from "@/assets/white-drop-down.png";
import Link from "next/link";
import SelectIntakePopup from "./SelectIntakePopup";
import WaterConsumptionPopup from "./WaterConsumptionPopup";
import FeedConsumptionPopup from "./FeedConsumptionPopup";
import { toast } from "react-toastify";
import Skeleton from "react-loading-skeleton";
import Select from "react-select";
import Filter from "./components/Filter";
import axiosInstance from "../common/axiosInstance";
import { pages } from "next/dist/build/templates/app-page";
import FormatDate from "@/components/FormatedDate";

interface MilkRecord {
  cattle: {
    type: string;
  };
}

type OptionType = {
  value: string;
  label: string;
};

// Filter state type
type FilterState = {
  selectedCows: OptionType[];
  selectedFeedNames: OptionType[];
  selectedSession: OptionType[];
  fromDate: Date | null;
  toDate: Date | null;
};

const RecentMilkProductionRecordPage = () => {
  const API_URI = process.env.NEXT_PUBLIC_BACKEND_API_URI;

  const [milkOverview, setMilkOverview] = useState({}) as any;

  const [allRecords, setAllRecords] = useState<MilkRecord[]>([]);

  const router = useRouter();

  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortByValue, setSortByValue] = useState("");
  const [intakePopup, setIntakePopup] = useState(false);
  const [intakeType, setIntakeType] = useState("Feed");
  const [isLoading, setIsLoading] = useState(false);
  const [waterData, setWaterData] = useState({
    cattleType: "",
    cattleId: "",
    session: "",
    consumedLitres: "",
    consumedDate: new Date().toISOString().split("T")[0],
  });
  const [popupWaterVisible, setPopupWaterVisible] = useState(false);
  const [popupFeedVisible, setPopupFeedVisible] = useState(false);
  const [feedData, setFeedData] = useState({
    cattleType: "",
    cattleId: "",
    session: "",
    feedName: "",
    consumedLitres: "",
    consumedDate: new Date().toISOString().split("T")[0],
  });

  const [skeletonLoading, setSkeletonLoading] = useState(true);
  const filterSelectRef = useRef<HTMLSelectElement>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const selectRef = useRef<HTMLSelectElement>(null);

  const [filterState, setFilterState] = useState<FilterState>({
    selectedCows: [],
    selectedFeedNames: [],
    selectedSession: [],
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
  const handleWaterChange = (updates: Partial<typeof waterData>) => {
    setWaterData((prev) => ({ ...prev, ...updates }));
  };
  const handleFeedChange = (updates: Partial<typeof waterData>) => {
    setFeedData((prev) => ({ ...prev, ...updates }));
  };

  const handleFeedSubmit = async () => {
    const {
      cattleType,
      cattleId,
      session,
      consumedLitres,
      consumedDate,
      feedName,
    } = feedData;
    setIsLoading(true);

    // ✅ Validation
    if (
      !cattleType ||
      !cattleId ||
      !session ||
      !consumedLitres ||
      !consumedDate ||
      !feedName
    ) {
      setIsLoading(false);
      toast.error("Please fill out all fields before submitting.");
      return;
    }

    // ✅ Prepare request body
    const requestBody = {
      type: cattleType.toUpperCase(),
      cattleName: cattleId,
      date: new Date(consumedDate).toISOString(),
      feedType: "FEED",
      feedName: feedData.feedName,
      session: session.toUpperCase(),
      quantity: consumedLitres,
    };

    try {
      const response = await axiosInstance.post(
        `/api/dashboard/feed-management/add-new-record`,
        requestBody
      );

      console.log("✅ Submitted successfully:", response.data);
      toast.success("Feed consumption data submitted successfully!");
      setIsLoading(false);
      // ✅ Reset form and close popup
      setFeedData({
        cattleType: "",
        cattleId: "",
        session: "",
        feedName: "",
        consumedLitres: "",
        consumedDate: "",
      });
      setPopupFeedVisible(false);
      fetchIntialData();
    } catch (error: any) {
      console.error("❌ Submission failed:", error);
      const errorMessage =
        error.response?.data?.message ||
        "Failed to submit data. Please try again.";
      setIsLoading(false);
      toast.error(errorMessage);
    }
  };

  const handleWaterSubmit = async () => {
    const { cattleType, cattleId, session, consumedLitres, consumedDate } =
      waterData;
    setIsLoading(true);
    // ✅ Validation
    if (
      !cattleType ||
      !cattleId ||
      !session ||
      !consumedLitres ||
      !consumedDate
    ) {
      setIsLoading(false);
      toast.error("Please fill out all fields before submitting.");
      return;
    }

    // ✅ Prepare request body
    const requestBody = {
      type: cattleType.toUpperCase(),
      cattleName: cattleId,
      date: new Date(consumedDate).toISOString(),
      feedType: "WATER",
      feedName: "Water Intake",
      session: session.toUpperCase(),
      quantity: consumedLitres,
    };

    try {
      const response = await axiosInstance.post(
        `/api/dashboard/feed-management/add-new-record`,
        requestBody
      );

      console.log("✅ Submitted successfully:", response.data);
      toast.success("Water consumption data submitted successfully!");
      setIsLoading(false);
      // ✅ Reset form and close popup
      setWaterData({
        cattleType: "",
        cattleId: "",
        session: "",
        consumedLitres: "",
        consumedDate: "",
      });
      setPopupWaterVisible(false);
      fetchIntialData();
    } catch (error: any) {
      console.error("❌ Submission failed:", error);
      const errorMessage =
        error.response?.data?.message ||
        "Failed to submit data. Please try again.";
      setIsLoading(false);
      toast.error(errorMessage);
    }
  };

  const handleFeedClose = () => {
    setFeedData({
      cattleType: "",
      cattleId: "",
      session: "",
      feedName: "",
      consumedLitres: "",
      consumedDate: "",
    });
    setPopupFeedVisible(false);
  };

  const handleWaterClose = () => {
    setWaterData({
      cattleType: "",
      cattleId: "",
      session: "",
      consumedLitres: "",
      consumedDate: "",
    });
    setPopupWaterVisible(false);
  };

  // fetching intial data
  const fetchIntialData = () => {
    const apiUrl = `/api/dashboard/feed-management/get-all-feed-records/${page}`;

    axiosInstance
      .get(apiUrl)
      .then((res) => {
        console.log("response data", res.data);
        setMilkOverview(res?.data?.feedManagementOverview);
        setAllRecords(res?.data?.feedManagementOverview?.allFeedRecords);
      })
      .catch((err) => console.log(err))
      .finally(() => setSkeletonLoading(false));
  };

  //extracting all the filter values from the filterState state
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

    // Append health status filter
    if (filterState.selectedSession.length > 0) {
      const healthValues = filterState.selectedSession
        .map((health) => health.value.toUpperCase())
        .join(",");
      params.append("filter", healthValues); // 2nd filter param
    }

    // Append breed filter
    if (filterState.selectedFeedNames.length > 0) {
      const breedValues = filterState.selectedFeedNames
        .map((breed) => breed.value.toUpperCase())
        .join(",");
      params.append("filter", breedValues); // 3rd filter param
    }

    return params.toString();
  };

  const fetchSearchedData = () => {
    const apiUrl = `/api/dashboard/feed-management/get-all-feed-records/${page}?search=${searchTerm}`;

    axiosInstance
      .get(apiUrl)
      .then((res) => {
        console.log("response data", res.data);
        setMilkOverview(res?.data?.feedManagementOverview);
        setAllRecords(res?.data?.feedManagementOverview?.allFeedRecords);
      })
      .catch((err) => console.log(err))
      .finally(() => setSkeletonLoading(false));
  };

  const fetchSortData = () => {
    const apiUrl = `/api/dashboard/feed-management/get-all-feed-records/${page}?sortBy=${sortByValue}`;

    axiosInstance
      .get(apiUrl)
      .then((res) => {
        console.log("response data", res.data);
        setMilkOverview(res?.data?.feedManagementOverview);
        setAllRecords(res?.data?.feedManagementOverview?.allFeedRecords);
      })
      .catch((err) => console.log(err))
      .finally(() => setSkeletonLoading(false));
  };

  const fetchFilterData = () => {
    const queryParams = buildFilterQuery();
    const apiUrl = `/api/dashboard/feed-management/get-all-feed-records/${page}${
      queryParams ? `?${queryParams}` : ""
    }`;

    axiosInstance
      .get(apiUrl)
      .then((res) => {
        console.log("response data", res.data);
        setMilkOverview(res?.data?.feedManagementOverview);
        setAllRecords(res?.data?.feedManagementOverview?.allFeedRecords);
      })
      .catch((err) => console.log(err))
      .finally(() => setSkeletonLoading(false));
  };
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

  useEffect(() => {
    fetchIntialData();
  }, []);

  // Handling the sortby , filter and search along with pagination

  useEffect(() => {
    setPage(1);
  }, [sortByValue, filterState, searchTerm]);

  useEffect(() => {
    fetchSearchedData();
    setSkeletonLoading(true);
  }, [page, searchTerm]);
  useEffect(() => {
    fetchSortData();
    setSkeletonLoading(true);
  }, [page, sortByValue]);

  useEffect(() => {
    fetchFilterData();
    setSkeletonLoading(true);
  }, [page, filterState]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleApplyFilters = (newFilterState: FilterState) => {
    console.log("New filter state:", newFilterState);
    setFilterState(newFilterState);
    setPage(1);
  };

  const handleNext = () => {
    if (intakeType === "Feed") {
      setPopupFeedVisible(true);
    } else {
      setPopupWaterVisible(true);
    }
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
    <div className="bg-white rounded-[20px]  px-4 sm:px-6 md:px-8 lg:px-10 llg:px-[44px] py-6 sm:py-8 md:py-10 lg:py-12 llg:py-[38px] flex flex-col gap-[30px]">
      <div className="flex flex-col items-start justify-between gap-4 mx-4 xxl:items-end xxl:flex-row xxl:gap-0">
        <div className="flex flex-col gap-1 sm:gap-2">
          <h1 className="text-[#4A4A4A] text-[18px] xs:text-[20px] sm:text-[22px] md:text-[24px] lg:text-[26px] xl:text-[28px] font-semibold font-dmsans">
            Cattle Feed Management
          </h1>
          <p className="text-[#39823E] text-[12px] xs:text-sm sm:text-base font-medium font-inter flex gap-1 items-center flex-wrap">
            <Link
              href="/cattle-feed-management"
              className="text-[#A4A4A4] text-[12px] xs:text-sm sm:text-base font-medium font-inter"
            >
              Dashboard
            </Link>
            <Image
              src={arrow}
              alt="arrow"
              width={16}
              className="w-auto h-auto"
            />
            <span className="text-[#39823E] text-[12px] xs:text-sm sm:text-base font-medium font-inter">
              Cattle Feed Management
            </span>
          </p>
        </div>
        <div className="grid w-full grid-cols-2 gap-3 mt-2 four-filter-options ssm:flex ssm:flex-wrap xl:w-auto sm:mt-0">
          {/* Search */}
          <div className="flex items-center px-3 h-[44px] bg-white border border-para rounded-lg w-full xxs:w-auto">
            <input
              type="text"
              placeholder="Search ID"
              value={searchTerm}
              onChange={handleSearchChange}
              className="w-full pr-2 text-sm bg-transparent border-none outline-none text-para"
            />
            <Image src={search} alt="search" width={18} className="w-4 h-4" />
          </div>

          {/* Sort */}
          {/* <div className="flex items-center gap-2 px-3 h-[44px] border border-para rounded-lg bg-white cursor-pointer w-full xxs:w-auto">
            <Image src={sortByImg} alt="sort" width={20} className="w-5 h-5" />
            <select
              value={sortType}
              onChange={(e) => handleSortChange(e.target.value)}
              className="text-sm text-[#4A4A4A] font-[500] bg-transparent outline-none border-none appearance-none cursor-pointer"
            >
              <option value="">Sort By</option>
              <option value="name-asc">A - Z</option>
              <option value="descending">Z - A</option>
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
            </select>
          </div> */}

          {/* Filter */}
          {/* <div className="flex items-center gap-2 px-3 h-[44px] bg-[#4A4A4A] text-white rounded-lg cursor-pointer w-full xxs:w-auto">
            <Image
              src={filterImg}
              alt="filter"
              width={20}
              className="w-5 h-5"
            />
            <select
              value={filterType}
              onChange={(e) => handleFilterChange(e.target.value)}
              className="text-sm text-white font-[500] bg-[#4A4A4A] outline-none border-none appearance-none cursor-pointer"
            >
              <option value="">Filter</option>
              {availableCattleTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div> */}

          <div className="relative inline-block" ref={wrapperRef}>
            {/* Custom trigger */}
            <div
              onClick={() => setMenuOpen((prev) => !prev)}
              className="border border-[#9CA3AF] flex gap-2 items-center rounded-lg py-[9px] px-2.5 justify-between cursor-pointer hover:border-[#6B7280] transition-colors duration-200 min-w-[140px] h-[44px]"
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
          <div className="">
            <Filter
              filterState={filterState}
              onApplyFilters={handleApplyFilters}
            />
          </div>

          {/* Add Button */}
          <div
            onClick={() => setIntakePopup(true)}
            className="flex justify-center ssm:justify-start items-center gap-2 px-3 h-[44px] bg-primary text-white text-sm font-[500] rounded-lg cursor-pointer w-full xxs:w-auto"
          >
            <Image src={whitePlus} alt="add" width={20} className="w-5 h-5" />
            <p className="whitespace-nowrap">Add Feed Record</p>
          </div>
        </div>
      </div>

      {/* Cattle Table */}
      <div className="overflow-x-auto">
        <div className="min-w-[900px] max-h-[500px] w-full">
          {/* Heading row */}
          <div className="grid grid-cols-[2fr_3fr_3fr_3fr_3fr_4fr_4fr_1fr] bg-[#39823E1A] mx-4 py-3 text-heading text-[16px] whitespace-nowrap rounded-2xl  gap-3 font-[500]">
            <p></p>
            <p className="truncate" title="Cattle Type">
              Cattle Type
            </p>
            <p className="truncate" title="Cattle ID">
              Cattle ID
            </p>
            <p className="truncate" title="Feed Name">
              Feed Name
            </p>
            <p className="truncate" title="Session">
              Session
            </p>
            <p className="truncate" title="Consumption Date">
              Consumption Date
            </p>
            <p className="truncate" title="Consumption Quantity">
              Consumption Quantity{" "}
            </p>
            <p></p>
          </div>

          {/* Data row */}

          {skeletonLoading
            ? Array.from({ length: 5 }).map((_, index) => (
                <div key={`skeleton-${index}`}>
                  <div className="grid grid-cols-[2fr_3fr_3fr_3fr_3fr_4fr_4fr_1fr] mx-4 py-3 text-[14px] whitespace-nowrap items-center gap-3">
                    <div className="flex items-center w-10 h-10 ml-4 overflow-hidden rounded-full">
                      <Skeleton circle height={40} width={40} />
                    </div>

                    <div className="text-left">
                      <Skeleton width={80} height={16} />
                    </div>

                    <div className="text-left">
                      <Skeleton width={100} height={16} />
                    </div>

                    <div className="text-left">
                      <Skeleton width={120} height={16} />
                    </div>

                    <div className="text-left">
                      <Skeleton width={90} height={16} />
                    </div>
                    <div className="text-left">
                      <Skeleton width={120} height={16} />
                    </div>

                    <div className="text-left">
                      <Skeleton width={120} height={16} />
                    </div>

                    <div className="flex justify-center">
                      <Skeleton width={30} height={30} borderRadius={6} />
                    </div>
                  </div>
                  <div className="w-full">
                    <hr className="border rounded-lg border-para opacity-20" />
                  </div>
                </div>
              ))
            : allRecords?.length > 0 &&
              allRecords.map((eachRecord: any) => (
                <div key={eachRecord.id}>
                  <div
                    className="grid grid-cols-[2fr_3fr_3fr_3fr_3fr_4fr_4fr_1fr] mx-4 py-3 text-[#4A4A4A] text-[14px] whitespace-nowrap items-center gap-3"
                    key={eachRecord.id}
                  >
                    <div className="w-10 h-10 rounded-[50%]overflow-hidden ml-4 flex object-cover">
                      <Image
                        src={eachRecord?.cattle?.image1}
                        width={100}
                        height={100}
                        alt="image1"
                        className="object-cover rounded-[50%]"
                      />
                    </div>

                    <p
                      className="text-[#4A4A4A] text-left truncate"
                      title={lowerExceptFirst(eachRecord?.cattle?.type)}
                    >
                      {lowerExceptFirst(eachRecord?.cattle?.type)}
                    </p>
                    <p
                      className="text-[#4A4A4A] text-left truncate"
                      title={"#" + eachRecord?.cattle?.cattleName}
                    >
                      {"#" + eachRecord?.cattle?.cattleName}
                    </p>
                    <p
                      className="text-[#4A4A4A] text-left truncate"
                      title={lowerExceptFirst(eachRecord.feedName)}
                    >
                      {lowerExceptFirst(eachRecord.feedName)}
                    </p>
                    <p
                      className="text-[#4A4A4A] text-left truncate"
                      title={lowerExceptFirst(eachRecord.session)}
                    >
                      {lowerExceptFirst(eachRecord.session)}
                    </p>
                    <p
                      className="text-[#4A4A4A] text-left truncate"
                      title={format(parseISO(eachRecord.date), "MMM dd, yyyy")}
                    >
                      {format(parseISO(eachRecord.date), "MMM dd, yyyy")}
                    </p>
                    <p
                      className="text-[#4A4A4A] text-left truncate"
                      title={eachRecord.quantity}
                    >
                      {eachRecord.quantity}
                    </p>

                    <div
                      className="flex justify-center"
                      onClick={() =>
                        router.push(
                          `/cattle-feed-management/${eachRecord?.cattle?.cattleName}`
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
                    <hr className="border rounded-lg border-para opacity-20" />
                  </div>
                </div>
              ))}
        </div>
      </div>

      {/*  Pagination */}
      <div className="flex flex-col items-start justify-between gap-2 mx-4 mt-4 ssm:flex-row sm:items-center sm:gap-4">
        <p className="text-sm text-[#4A4A4A] font-inter">
          Showing {getStartEntry()} to {pageSize * page} of{" "}
          {milkOverview?.totalCount} entries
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
      {intakePopup && (
        <SelectIntakePopup
          nextWater={handleNext}
          onClose={() => setIntakePopup(false)}
          intakeType={intakeType}
          onChange={setIntakeType}
        />
      )}
      {popupWaterVisible && (
        <WaterConsumptionPopup
          data={waterData}
          onChange={handleWaterChange}
          onClose={handleWaterClose}
          onSubmit={handleWaterSubmit}
          isEdit={false}
          loading={isLoading}
          isDetailPage ={false}
        />
      )}
      {intakePopup && (
        <SelectIntakePopup
          nextWater={handleNext}
          onClose={() => setIntakePopup(false)}
          intakeType={intakeType}
          onChange={setIntakeType}
        />
      )}
      {popupFeedVisible && (
        <FeedConsumptionPopup
          data={feedData}
          onChange={handleFeedChange}
          onClose={handleFeedClose}
          onSubmit={handleFeedSubmit}
          isEdit={false}
          loading={isLoading}
          isDetailPage ={false}
        />
      )}
    </div>
  );
};

export default RecentMilkProductionRecordPage;
