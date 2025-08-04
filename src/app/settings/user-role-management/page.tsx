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
import threeDots from "@/assets/three-dots.svg";
// import AddMilkRecord from "../components/AddMilkRecord";
import ClientLayout from "@/app/ClientLayout";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Select from "react-select";
// import Filter from "./components/Filter";
import axiosInstance from "@/app/common/axiosInstance";
import FormatDate from "@/components/FormatedDate";
import Filter from "./components/Filter";
import { createPortal } from "react-dom";
import viewIcon from "@/assets/view.svg";
import editIcon from "@/assets/edit.png";
import deleteImage from "@/assets/delete.png";
import AddRoles from "./components/EditRoles";
import Link from "next/link";
import PopupModal from "@/app/common/ConfirmationModal";
import { toast } from "react-toastify";

type OptionType = {
  value: string;
  label: string;
};

// Filter state type
type FilterState = {
  selectedRole: OptionType[];
  fromDate: Date | null;
  toDate: Date | null;
};

const types = ["COW", "BUFFALO", "GOAT"];

const AllMilkRecords = () => {
  const router = useRouter();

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
    selectedRole: [],
    fromDate: null,
    toDate: null,
  });

  console.log("Filter state:", filterState);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [activeDropdownId, setActiveDropdownId] = useState<number | null>(null);
  const [editId, setEditId] = useState("");
  const [role, setRole] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<{
    [key: string]: React.RefObject<HTMLDivElement | null>;
  }>({});

  const DropdownPortal = ({
    isOpen,
    onClose,
    triggerRef,
    onEdit,
    onDelete,
  }: {
    isOpen: boolean;
    onClose: () => void;
    triggerRef: React.RefObject<HTMLDivElement | null>;
    onEdit: () => void;
    onDelete: () => void;
  }) => {
    const [position, setPosition] = useState({ top: 0, left: 0 });
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      if (isOpen && triggerRef.current) {
        const rect = triggerRef.current.getBoundingClientRect();
        setPosition({
          top: rect.top + window.scrollY - 10,
          left: rect.left + window.scrollX - 130,
        });
      }
    }, [isOpen, triggerRef]);

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          dropdownRef.current &&
          !dropdownRef.current.contains(event.target as Node) &&
          triggerRef.current &&
          !triggerRef.current.contains(event.target as Node)
        ) {
          onClose();
        }
      };

      const handleScroll = () => {
        if (isOpen && triggerRef.current) {
          const rect = triggerRef.current.getBoundingClientRect();
          setPosition({
            top: rect.top + window.scrollY - 10,
            left: rect.left + window.scrollX - 90,
          });
        }
      };

      if (isOpen) {
        document.addEventListener("mousedown", handleClickOutside);
        window.addEventListener("scroll", handleScroll, true);
        return () => {
          document.removeEventListener("mousedown", handleClickOutside);
          window.removeEventListener("scroll", handleScroll, true);
        };
      }
    }, [isOpen, onClose, triggerRef]);

    if (!isOpen || typeof window === "undefined") return null;

    return createPortal(
      <div
        ref={dropdownRef}
        className="absolute z-40 flex flex-col w-[152px] bg-[#F6F6F6] rounded-2xl shadow-md items-start justify-center"
        style={{
          top: `${position.top}px`,
          left: `${position.left}px`,
        }}
      >
        <button
          onClick={() => router.push(`/settings/user-role-management/${role}`)}
          className="flex items-center w-full gap-2.5 px-8 py-3 text-center border-b hover:bg-gray-50 rounded-t-2xl"
        >
          <Image src={viewIcon} alt="edit-milk" className="w-[20px] h-auto" />
          <span className="text-[16px] font-medium text-heading">View</span>
        </button>
        {/* <hr className="my-1 border-b border-black" /> */}
        <button
          onClick={() =>
            router.push(`/settings/user-role-management/edit-user-role/${role}`)
          }
          className="flex items-center w-full gap-2.5 px-8 py-3 border-b hover:bg-gray-50 rounded-t-2xl"
        >
          <Image src={editIcon} alt="edit-milk" className="w-[20px] h-auto" />
          <span className="text-[16px] font-medium text-heading">Edit</span>
        </button>
        {/* <hr className="my-1 border-t border-gray-200" /> */}
        <button
          className="flex items-center w-full gap-2.5 px-8 py-3 hover:bg-gray-50 rounded-b-2xl"
          onClick={onDelete}
        >
          <Image
            src={deleteImage}
            alt="delete-milk"
            className="w-[20px] h-auto"
          />
          <span className="text-[16px] font-medium text-heading">Delete</span>
        </button>
      </div>,
      document.body
    );
  };

  // Function to get or create ref for a record
  const getTriggerRef = (recordId: string) => {
    if (!triggerRefs.current[recordId]) {
      triggerRefs.current[recordId] = { current: null };
    }
    return triggerRefs.current[recordId];
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setActiveDropdownId(null); // Close dropdown
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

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

  const handleEdit = (feed: any) => {
    setEditId(feed.id);
    setActiveDropdownId(null);
    console.log("Edit:", feed);
  };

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

const buildFilterQuery = () => {
  const params = new URLSearchParams();

  if (filterState.fromDate) {
    params.append("fromDate", FormatDate(filterState.fromDate));
  }

  if (filterState.toDate) {
    params.append("toDate", FormatDate(filterState.toDate));
  }

  if (filterState.selectedRole.length > 0) {
    filterState.selectedRole.forEach((role) => {
      params.append("filter", role.value); // correctly appending multiple filter params
    });
  }

  if (sortByValue) {
    params.append("sortBy", sortByValue);
  }

  if (searchValue) {
    params.append("search", searchValue);
  }

  return params;
};

const fetchingAllMilkRecords = () => {
  const queryParams = buildFilterQuery();

  axiosInstance
    .get(`/api/super-admin/fetch-all-roles/${page}?${queryParams.toString()}`) // ✅ Use query string directly
    .then((res) => {
      setMilkOverview(res?.data?.roleDashboardData?.allRolesDetails);
      setAllRecords(res?.data?.roleDashboardData?.allRolesDetails);
    })
    .catch((err) => console.log(err))
    .finally(() => {
      setSkeletonTableLoader(false);
    });
};


  useEffect(() => {
    fetchingAllMilkRecords();
    setSkeletonTableLoader(true);
  }, [page, sortByValue, searchValue, filterState]);


  // Handling the sortby , filter and search along with pagination

  // useEffect(() => {
  //   setPage(1);
  //   setSkeletonTableLoader(true);
  // }, [sortByValue, filterState, searchValue]);

  // const fetchSortData = () => {
  //   axiosInstance
  //     .get(`/api/dashboard/milk/all-milk-records/${page}?sortBy=${sortByValue}`)
  //     .then((res) => {
  //       setMilkOverview(res?.data?.milkOverview);
  //       setAllRecords(res?.data?.milkOverview?.allRecords);
  //     })
  //     .catch((err) => console.log(err))
  //     .finally(() => setSkeletonTableLoader(false));
  // };

  //extracting all the filter values from the filterState state
  // const buildFilterQuery = () => {
  //   const params = new URLSearchParams();

  //   if (sortByValue) {
  //     params.append("sortBy", sortByValue);
  //   }

  //   if (filterState.fromDate) {
  //     params.append("fromDate", FormatDate(filterState.fromDate));
  //   }
  //   if (filterState.toDate) {
  //     params.append("toDate", FormatDate(filterState.toDate));
  //   }

  //   if (filterState.selectedCows.length > 0) {
  //     const cowValues = filterState.selectedCows
  //       .map((cow) => cow.value.toUpperCase())
  //       .join(",");
  //     params.append("filter", cowValues); // 1st filter param
  //   }

  //   // Append health status filter
  //   if (filterState.selectedHealth.length > 0) {
  //     const healthValues = filterState.selectedHealth
  //       .map((health) => health.value)
  //       .join(",");
  //     params.append("filter", healthValues); // 2nd filter param
  //   }

  //   return params.toString();
  // };

  // const fetchFilterData = () => {
  //   const queryParams = buildFilterQuery();
  //   axiosInstance
  //     .get(
  //       `/api/dashboard/milk/all-milk-records/${page}${
  //         queryParams ? `?${queryParams}` : ""
  //       }`
  //     )
  //     .then((res) => {
  //       console.log(res);
  //       setMilkOverview(res?.data?.milkOverview);
  //       setAllRecords(res?.data?.milkOverview?.allRecords);
  //     })
  //     .catch((err) => console.log(err))
  //     .finally(() => setSkeletonTableLoader(false));
  // };

  // const fetchSearchedData = () => {
  //   axiosInstance
  //     .get(`/api/dashboard/milk/all-milk-records/${page}?search=${searchValue}`)
  //     .then((res) => {
  //       setMilkOverview(res?.data?.milkOverview);
  //       setAllRecords(res?.data?.milkOverview?.allRecords);
  //     })
  //     .catch((err) => console.log(err))
  //     .finally(() => setSkeletonTableLoader(false));
  // };

  // useEffect(() => {
  //   fetchSortData();
  // }, [page, sortByValue]);

  // useEffect(() => {
  //   fetchFilterData();
  // }, [page, filterState]);

  // useEffect(() => {
  //   fetchSearchedData();
  // }, [page, searchValue]);

  const handleApplyFilters = (newFilterState: FilterState) => {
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

  const deleteRole = (id: any) => {
    axiosInstance
      .delete(`/api/super-admin/delete-role/${id}`)
      .then((res) => {
        toast.success(res?.data?.message || "Role deleted successfully!");
        fetchingAllMilkRecords();
        setDeleteId(null);
        setIsModalOpen(false);
      })
      .catch((err) => {console.log(err), toast.error(err?.response?.data?.message || "Something went wrong!");});
  }
  //   const handleDelete = async (id: number) => {
  //   try {
  //     const response = await axiosInstance.delete(
  //       `/api/dashboard/feed-management/delete-specific-record/${id}`
  //     );
  //     toast.success("Record deleted successfully!");
  //     console.log("Deleted record ID:", response.data);
  //     refreshData();
  //   } catch (error) {
  //     console.error("Error deleting feed record:", error);
  //     toast.error("Failed to delete record. Please try again.");
  //   } finally {
  //     setIsModalOpen(false); // Close modal after delete attempt
  //   }
  // };
  return (
    <div className="relative flex flex-col gap-[24px] rounded-[20px] bg-white py-6 overflow-hidden lg:mr-2">
      <div className="flex flex-col items-start justify-between gap-4 mx-4 xl:items-end xl:flex-row xl:gap-0 xl:mx-10">
        <div className="flex flex-col gap-2">
          <h1 className="font-dmSans text-[18px] xxs:text-[28px] text-[#4A4A4A] font-[600]">
            User Role Management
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
                User Role Management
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
            onClick={() =>
              router.push("/settings/user-role-management/add-user-role")
            }
          >
            <Image src={whitePlus} alt="add" className="w-[20px] h-auto" />
            <p className="text-sm text-white font-[500]">Add New Role</p>
          </div>
        </div>
      </div>

      {/* Cattle Table */}
      <div className="mt-6 overflow-x-auto">
        <div className="min-w-[900px] w-full">
          {/* Heading row */}
          <div className="grid grid-cols-[3fr_3fr_3fr_3fr_1fr] bg-[#F1F6F2] py-5 text-heading text-[16px] whitespace-nowrap rounded-2xl px-8 mx-4 gap-3 font-[500]">
            <p className="truncate" title="S.No">
              S.No
            </p>
            <p className="truncate" title="Role Name">
              Role Name
            </p>
            <p className="truncate" title="Created on">
              Created on
            </p>
            <p className="truncate" title="No of User’s">
              No of User’s
            </p>
            <p></p>
          </div>

          {/* Data row */}
          <div className="max-h-[480px] overflow-y-auto">
            {skeletonTableLoader ? (
              [...Array(8)].map((_, index) => (
                <div key={index}>
                  <div className="grid grid-cols-[3fr_3fr_3fr_3fr_1fr] py-3 mx-4 px-8 gap-3">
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
              allRecords.map((eachRecord: any, index) => (
                <div key={eachRecord.id}>
                  <div className="grid grid-cols-[3fr_3fr_3fr_3fr_1fr] py-5 text-[#4A4A4A] text-[14px] whitespace-nowrap items-center mx-4 px-8 gap-3">
                    <p className="truncate " title={(index + 1).toString()}>
                      {(index + 1).toString()}
                    </p>
                    <p className="truncate " title={`${eachRecord?.name}`}>
                      {eachRecord?.name}
                    </p>
                    <p
                      className="truncate "
                      title={format(
                        parseISO(eachRecord.createdAt),
                        "MMM dd, yyyy"
                      )}
                    >
                      {format(parseISO(eachRecord.createdAt), "MMM dd, yyyy")}
                    </p>
                    <p className="px-2 truncate" title={eachRecord.totalUsers}>
                      {eachRecord.totalUsers}
                    </p>

                    <div
                      ref={getTriggerRef(eachRecord?.id)}
                      className="flex justify-center"
                      onClick={() => {
                        setActiveDropdownId((prev) =>
                          prev === eachRecord?.id ? "" : eachRecord?.id
                        );
                        setRole(eachRecord?.name);
                      }}
                    >
                      <button className="bg-[#0E9347] rounded-[8px] p-[10px]">
                        <Image
                          src={threeDots}
                          alt="More"
                          width={20}
                          height={20}
                        />
                      </button>
                    </div>
                    <DropdownPortal
                      isOpen={activeDropdownId === eachRecord?.id}
                      onClose={() => setActiveDropdownId(null)}
                      triggerRef={getTriggerRef(eachRecord?.id)}
                      onEdit={() => handleEdit(eachRecord)}
                      onDelete={() => {
                        setIsModalOpen(true);
                        setDeleteId(eachRecord.id);
                        setActiveDropdownId(null);
                      }}
                    />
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
      {deleteId && isModalOpen && (
        <PopupModal
          onClose={() => setIsModalOpen(false)}
          onConfirm={() => deleteRole(deleteId)}
          data={role}
        />
      )}

      {/*  Pagination */}
      <div className="flex flex-col items-center justify-between gap-2 mx-10 mt-3 sm:flex-row">
        <p className="text-sm">
          Showing {getStartEntry()} to {pageSize * page} of{" "}
          {milkOverview?.length} entries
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
    </div>
  );
};

export default AllMilkRecords;
