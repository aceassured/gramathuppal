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
import AddVaccineRecordPopup from "./components/AddVaccineRecordPopup";
import { toast } from "react-toastify";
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
  fromDate: Date | null;
  toDate: Date | null;
};
const CattleVaccineRecordPage = () => {
  const [milkOverview, setMilkOverview] = useState({}) as any;

  const [allRecords, setAllRecords] = useState([]);
  const [skeletonTableLoader, setSkeletonTableLoader] = useState(true);

  const router = useRouter();

  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortByValue, setSortByValue] = useState(""); // e.g. "az", "za", "oldest", "newest"
  const [isLoading, setIsLoading] = useState(false);

  const filterSelectRef = useRef<HTMLSelectElement>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const selectRef = useRef<HTMLSelectElement>(null);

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

  //Perfroming search, filter and sort operations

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
    return params.toString();
  };

  const fetchInitialRecords = async () => {
    axiosInstance
      .get(`/api/dashboard/doctor/vaccination/all-vaccination-records/${page}`)
      .then((res) => {
        console.log(res);
        setMilkOverview(res?.data?.checkupDashboard);
        setAllRecords(res?.data?.checkupDashboard?.allReports);
      })
      .catch((err) => console.log(err))
      .finally(() => setSkeletonTableLoader(false));
  };

  const fetchSearchRecords = async () => {
    axiosInstance
      .get(
        `/api/dashboard/doctor/vaccination/all-vaccination-records/${page}?search=${searchTerm}`
      )
      .then((res) => {
        console.log(res);
        setMilkOverview(res?.data?.checkupDashboard);
        setAllRecords(res?.data?.checkupDashboard?.allReports);
      })
      .catch((err) => console.log(err))
      .finally(() => setSkeletonTableLoader(false));
  };
  const fetchSortRecords = async () => {
    axiosInstance
      .get(
        `/api/dashboard/doctor/vaccination/all-vaccination-records/${page}?sortBy=${sortByValue}`
      )
      .then((res) => {
        console.log(res);
        setMilkOverview(res?.data?.checkupDashboard);
        setAllRecords(res?.data?.checkupDashboard?.allReports);
      })
      .catch((err) => console.log(err))
      .finally(() => setSkeletonTableLoader(false));
  };

  const fetchFilterRecords = async () => {
    const queryParams = buildFilterQuery();
    axiosInstance
      .get(
        `/api/dashboard/doctor/vaccination/all-vaccination-records/${page}${
          queryParams ? `?${queryParams}` : ""
        }`
      )
      .then((res) => {
        console.log(res);
        setMilkOverview(res?.data?.checkupDashboard);
        setAllRecords(res?.data?.checkupDashboard?.allReports);
      })
      .catch((err) => console.log(err))
      .finally(() => setSkeletonTableLoader(false));
  };

  useEffect(() => {
    fetchInitialRecords();
    setSkeletonTableLoader(true);
  }, []);

  useEffect(() => {
    fetchSearchRecords();
    setSkeletonTableLoader(true);
  }, [page, searchTerm]);

  useEffect(() => {
    fetchSortRecords();
    setSkeletonTableLoader(true);
  }, [page, sortByValue]);

  useEffect(() => {
    fetchFilterRecords();
    setSkeletonTableLoader(true);
  }, [page, filterState]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleApplyFilters = (newFilterState: FilterState) => {
    console.log("New filter state:", newFilterState);
    setFilterState(newFilterState);
    setPage(1);
  };

  const [popupAddHealthVisible, setPopupAddHealthVisible] = useState(false);
  const [feedData, setFeedData] = useState({
    cattleType: "",
    cattleId: "",
    doctorName: "",
    doctorPhone: "",
    name: "",
    notes: "",
    date: new Date().toISOString().split("T")[0],
  });

  const handleAddHealthChange = (updates: Partial<typeof feedData>) => {
    setFeedData((prev) => ({ ...prev, ...updates }));
  };

  const handleAddHealthSubmit = async () => {
    const { cattleType, cattleId, doctorName, doctorPhone, date, name, notes } =
      feedData;
    setIsLoading(true);
    // ✅ Validation
    if (
      !cattleType ||
      !cattleId ||
      !doctorName ||
      !doctorPhone ||
      !date ||
      !name ||
      !notes
    ) {
      setIsLoading(false);
      toast.error("Please fill out all required fields.");
      return;
    }

    const requestBody = {
      date: new Date(date).toISOString(),
      name: name, // ❗️you can make this dynamic later
      notes: notes, // ❗️replace with actual notes field
      type: cattleType.toUpperCase(),
      doctorName: doctorName, // ✅ replace with dynamic doctor if available
      doctorPhone: doctorPhone, // ✅ replace with dynamic phone if available
      cattleName: cattleId,
    };

    try {
      const response = await axiosInstance.post(
        `/api/dashboard/doctor/vaccination/add-new`,
        requestBody
      );

      console.log("✅ Vaccination record added:", response.data);
      toast.success("Vaccination record submitted successfully!");
      setIsLoading(false);
      // ✅ Reset form
      setFeedData({
        cattleType: "",
        cattleId: "",
        doctorName: "",
        doctorPhone: "",
        name: "",
        notes: "",
        date: new Date().toISOString().split("T")[0],
      });
      setPopupAddHealthVisible(false);
      fetchInitialRecords();
    } catch (error: any) {
      console.error("❌ Submission failed:", error);
      const errorMessage =
        error.response?.data?.message ||
        "Failed to submit vaccination record. Please try again.";
      setIsLoading(false);
      toast.error(errorMessage);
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
    control: () => ({
      "&:hover": { borderColor: "#39823E" },
    }), // Hide default control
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
    <div className="rounded-[20px] bg-[#FFFFFF] py-6">
      <div className="flex w-full gap-4 px-4 xs:flex-col xxl:px-8 xll:flex-row xll:items-end xll:justify-between">
        {/* Left Section */}
        <div className="flex flex-col gap-1 sm:gap-2">
          <h1 className="text-[#4A4A4A] text-[18px] xs:text-[20px] sm:text-[22px] md:text-[24px] lg:text-[26px] xl:text-[28px] font-semibold font-dmsans">
            Vaccination Records
          </h1>
          <p className="text-[#39823E] text-[12px] xs:text-sm sm:text-base font-medium font-inter flex gap-1 items-center flex-wrap">
            <Link
              href="/health-management/cattle-vaccine-management"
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
              Vaccination Records
            </span>
          </p>
        </div>

        {/* Right Section: Buttons */}

        <div className="grid items-end grid-cols-2 md:flex md:gap-3 gap-x-3 gap-y-3 four-filter-options">
          {/* Search */}
          <div className="flex items-center px-3 h-[44px] bg-white border border-para rounded-lg w-full ">
            <input
              type="text"
              placeholder="Search ID"
              value={searchTerm}
              onChange={handleSearchChange}
              className="w-full pr-2 text-sm bg-transparent border-none outline-none text-para"
            />
            <Image src={search} alt="search" width={18} className="w-4 h-4" />
          </div>

          <div className="relative inline-block w-full" ref={wrapperRef}>
            {/* Custom trigger */}
            <div
              onClick={() => setMenuOpen((prev) => !prev)}
              className="border border-[#9CA3AF] flex gap-2 items-center rounded-lg py-[11px] px-2.5 justify-between cursor-pointer hover:border-[#6B7280] transition-colors duration-200 min-w-[140px]"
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

          {/* Add Button */}
          <div
            onClick={() => setPopupAddHealthVisible(true)}
            className="flex items-center justify-center xs:gap-2 lg:gap-1 llg:gap-2 min-w-[220px] px-3 h-[44px] bg-primary text-white text-sm font-[500] rounded-lg cursor-pointer w-full"
          >
            <Image src={whitePlus} alt="add" width={20} className="w-5 h-5" />
            <p className="whitespace-nowrap">Add Vaccination Record</p>
          </div>
        </div>
      </div>
      {/* Cattle Table */}
      <div className="mt-6 overflow-x-auto">
        <div className="min-w-[900px] max-h-[600px] w-full">
          {/* Heading row */}
          <div className="grid grid-cols-[2fr_3fr_3fr_3fr_3fr_6fr_2fr] bg-[#39823E1A] py-3 text-heading text-[16px] whitespace-nowrap rounded-2xl mx-4 gap-3 font-[500]">
            <p className="text-left"></p>
            <p className="text-left truncate" title="Cattle Type">
              Cattle Type
            </p>
            <p className="text-left truncate" title="Cattle ID">
              Cattle ID
            </p>
            <p className="text-left truncate" title="Vaccine Name">
              Vaccine Name
            </p>
            <p className="text-left truncate" title="Date">
              Date
            </p>
            <p className="text-left truncate" title="Notes">
              Notes
            </p>
            <p className="text-left"></p>
          </div>

          {/* Data row */}
          {skeletonTableLoader
            ? Array.from({ length: 5 }).map((_, index) => (
                <div key={`skeleton-${index}`}>
                  <div className="grid grid-cols-[2fr_3fr_3fr_3fr_3fr_6fr_2fr] py-3 text-[14px] whitespace-nowrap items-center mx-4 gap-3">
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

                    <div className="text-left max-w-[380px]">
                      <Skeleton width={350} height={16} />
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
              allRecords?.map((eachRecord: any) => {
                return (
                  <div key={eachRecord.id}>
                    <div
                      className="grid grid-cols-[2fr_3fr_3fr_3fr_3fr_6fr_2fr] py-3 text-[#4A4A4A] text-[14px] whitespace-nowrap items-center mx-4 gap-3"
                      key={eachRecord.id}
                    >
                      <div className="w-10 h-10 rounded-[50%] overflow-hidden ml-4 flex object-cover">
                        <Image
                          src={eachRecord?.cattle?.image1}
                          width={100}
                          height={100}
                          alt="image1"
                          className="object-cover rounded-[50%]"
                        />
                      </div>

                      <p
                        className="text-left truncate"
                        title={lowerExceptFirst(eachRecord?.cattle?.type)}
                      >
                        {lowerExceptFirst(eachRecord?.cattle?.type)}
                      </p>

                      {/* Cattle ID */}
                      <p
                        className="text-left truncate"
                        title={`#${eachRecord?.cattle?.cattleName}`}
                      >
                        {"#" + eachRecord?.cattle?.cattleName}
                      </p>

                      <p
                        title={eachRecord.name}
                        className="text-left truncate text-ellipsis overflow-hidden max-w-[220px]"
                      >
                        {lowerExceptFirst(eachRecord.name)}
                      </p>
                      {/* Date */}
                      <p
                        className="text-left truncate"
                        title={format(
                          parseISO(eachRecord.date),
                          "MMM dd, yyyy"
                        )}
                      >
                        {format(parseISO(eachRecord.date), "MMM dd, yyyy")}
                      </p>

                      {/* Prescription (with ellipsis) */}

                      {/* Description (with ellipsis) */}
                      <p
                        title={eachRecord.notes}
                        className="text-left truncate text-ellipsis overflow-hidden max-w-[380px]"
                      >
                        {lowerExceptFirst(eachRecord.notes)}
                      </p>

                      <div
                        className="flex justify-center"
                        onClick={() =>
                          router.push(
                            `/health-management/cattle-vaccine-management/${eachRecord?.cattle?.cattleName}`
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
                );
              })}
        </div>
      </div>

      {/*  Pagination */}
      <div className="flex flex-col items-start justify-between gap-2 mx-4 mt-4 ssm:flex-row sm:items-center sm:gap-4">
        <p className="text-sm text-[#4A4A4A] font-inter">
          Showing {getStartEntry()} to {pageSize * page} of {allRecords?.length}{" "}
          entries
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

      {popupAddHealthVisible && (
        <AddVaccineRecordPopup
          data={feedData}
          detailPage={false}
          onChange={handleAddHealthChange}
          onClose={() => setPopupAddHealthVisible(false)}
          onSubmit={handleAddHealthSubmit}
          loading={isLoading}
        />
      )}
    </div>
  );
};

export default CattleVaccineRecordPage;
