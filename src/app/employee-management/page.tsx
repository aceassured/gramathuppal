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
// import AddVaccineRecordPopup from "./components/AddVaccineRecordPopup";
import { toast } from "react-toastify";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Select from "react-select";
import viewIcon from "@/assets/view.svg";
import editIcon from "@/assets/edit.png";
import deleteImage from "@/assets/delete.png";
import threeDots from "@/assets/three-dots.svg";

import axiosInstance from "@/app/common/axiosInstance";
import FormatDate from "@/components/FormatedDate";
import Filter from "./components/Filter";
import AddEmployeePopup from "./components/AddEmployeePopup";
import { createPortal } from "react-dom";
import PopupModal from "../common/ConfirmationModal";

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
type EmployeeFormData = {
  name: string;
  email: string;
  mobile: string;
  roleName: string;
  address: string;
  active: boolean;

};
type Employee = EmployeeFormData & {
  id: string;
  status: "Active" | "Inactive";
};

const EmployeeManagementPage = () => {
  const [milkOverview, setMilkOverview] = useState({}) as any;
  const [allRecords, setAllRecords] = useState<Employee[]>([]);

  // const [allRecords, setAllRecords] = useState([]);
  const [skeletonTableLoader, setSkeletonTableLoader] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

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
    selectedRole: [],
    fromDate: null,
    toDate: null,
  });
  const [popupAddEmployee, setPopupAddEmployee] = useState(false);
  const [popupEditEmployee, setPopupEditEmployee] = useState(false);

  const [formData, setFormData] = useState<EmployeeFormData>({
    name: "",
    email: "",
    mobile: "",
    roleName: "",
    address: "",
    active: true,
  });
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [activeDropdownId, setActiveDropdownId] = useState<number | null>(null);
  const [editId, setEditId] = useState("");
  const [viewPopup, setViewPopup] = useState("")
  const [role, setRole] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<{
    [key: string]: React.RefObject<HTMLDivElement | null>;
  }>({});
  // For the view
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<any>(null);

  // for the popup view
  const [popupViewEmployee, setPopupViewEmployee] = useState(false);
  const [viewData, setViewData] = useState(null);

  const DropdownPortal = ({
    isOpen,
    onClose,
    triggerRef,
    onView,
    onEdit,
    onDelete,
  }: {
    isOpen: boolean;
    onClose: () => void;
    triggerRef: React.RefObject<HTMLDivElement | null>;
    onView: () => void;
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
          // onClick={() => router.push(`/settings/user-role-management/${role}`)}
          onClick={onView}
          className="flex items-center w-full gap-2.5 px-8 py-3 text-center border-b hover:bg-gray-50 rounded-t-2xl"
        >
          <Image src={viewIcon} alt="edit-milk" className="w-[20px] h-auto" />
          <span className="text-[16px] font-medium text-heading">View</span>
        </button>
        {/* <hr className="my-1 border-b border-black" /> */}
        <button
          // onClick={() =>
          //   router.push(`/settings/user-role-management/edit-user-role/${role}`)
          // }
          onClick={onEdit}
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

  const handleEdit = (feed: any) => {
    setEditId(feed.id);
    setActiveDropdownId(null);
    setPopupEditEmployee(true);
    setFormData((prevFormData) => ({
      ...prevFormData,
      name: feed.name,
      email: feed.email,
      mobile: feed.mobile,
      address: feed.address,
      roleName: feed.roleName,
    }));
    console.log("Edit:", feed);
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

  const ViewEmployeePopup = ({
    data,
    onClose,
  }: {
    data: any;
    onClose: () => void;
  }) => {
    if (!data) return null;

    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
        <div className="bg-white rounded-lg p-6 w-96 shadow-lg">
          <h2 className="text-lg font-bold mb-4">Employee Details</h2>
          <p><strong>Name:</strong> {data.name}</p>
          <p><strong>Email:</strong> {data.email}</p>
          <p><strong>Mobile:</strong> {data.mobile}</p>
          <p><strong>Role:</strong> {data.roleName}</p>
          <p><strong>Address:</strong> {data.address}</p>
          <p><strong>Status:</strong> {data.active ? "Active" : "Inactive"}</p>

          <div className="mt-4 flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  };


  const handleAddEmployeeChange = (updatedData: Partial<EmployeeFormData>) => {
    setFormData({ ...formData, ...updatedData });
  };

  const handleAddEmployeeSubmit = async (e: any) => {
    e.preventDefault();
    setIsLoading(true);
    const { name, mobile, address, roleName } = formData;
    if (!name || !mobile || !address || !roleName) {
      setIsLoading(false);
      toast.error("Please fill all the fields");
      return;
    }
    try {
      const response = await axiosInstance.post(
        "/api/super-admin/create-employee",
        formData
      );
      if (response.status === 201) {
        toast.success("Employee added successfully!");
        setFormData({
          name: "",
          email: "",
          mobile: "",
          roleName: "",
          address: "",
          active: true,
        });
        setIsLoading(false);
        setPopupAddEmployee(false);
        fetchingAllMilkRecords();
      }
    } catch (error) {
      setIsLoading(false);
      toast.error("Failed to add employee. Please try again.");
    }
  };


  const handleEditEmployeeSubmit = async (e: any) => {
    e.preventDefault();
    setIsLoading(true);
    const { name, mobile, address, roleName } = formData;
    if (!name || !mobile || !address || !roleName) {
      setIsLoading(false);
      toast.error("Please fill all the fields");
      return;
    }
    try {
      const response = await axiosInstance.put(
        `/api/super-admin/edit-employee/${editId}`,
        formData
      );
      if (response.status === 200) {
        toast.success("Employee edited successfully!");
        setFormData({
          name: "",
          email: "",
          mobile: "",
          roleName: "",
          address: "",
          active: true,
        });
        setIsLoading(false);
        setPopupEditEmployee(false);
        fetchingAllMilkRecords();
      }
    } catch (error) {
      setIsLoading(false);
      toast.error("Failed to edit employee. Please try again.");
    }
  };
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

    if (filterState.selectedRole.length > 0) {
      const cowValues = filterState.selectedRole
        .map((cow) => cow.value)
        .join(",");
      params.append("filter", cowValues); // 1st filter param
    }
    // if (filterState.selectedEmpID.length > 0) {
    //   const cowValues = filterState.selectedEmpID
    //     .map((cow) => cow.value)
    //     .join(",");
    //   params.append("filter", cowValues); // 1st filter param
    // }
    return params.toString();
  };

  const deleteRole = (id: any) => {
    axiosInstance
      .delete(`/api/super-admin/delete-employee/${id}`)
      .then((res) => {
        toast.success(res?.data?.message || "Employee deleted successfully!");
        fetchingAllMilkRecords();
        setDeleteId(null);
        setIsModalOpen(false);
      })
      .catch((err) => {
        console.log(err),
          toast.error(err?.response?.data?.message || "Something went wrong!");
      });
  };




  const sortedRecords = allRecords
    ?.slice()
    .sort((a, b) => {
      if (a.status === "Active" && b.status !== "Active") return -1;
      if (a.status !== "Active" && b.status === "Active") return 1;
      return 0;
    });

  // const fetchInitialRecords = async () => {
  //   axiosInstance
  //     .get(`/api/dashboard/doctor/vaccination/all-vaccination-records/${page}`)
  //     .then((res) => {
  //       console.log(res);
  //       setMilkOverview(res?.data?.checkupDashboard);
  //       setAllRecords(res?.data?.checkupDashboard?.allReports);
  //     })
  //     .catch((err) => console.log(err))
  //     .finally(() => setSkeletonTableLoader(false));
  // };

  // const fetchSearchRecords = async () => {
  //   axiosInstance
  //     .get(
  //       `/api/dashboard/doctor/vaccination/all-vaccination-records/${page}?search=${searchTerm}`
  //     )
  //     .then((res) => {
  //       console.log(res);
  //       setMilkOverview(res?.data?.checkupDashboard);
  //       setAllRecords(res?.data?.checkupDashboard?.allReports);
  //     })
  //     .catch((err) => console.log(err))
  //     .finally(() => setSkeletonTableLoader(false));
  // };
  // const fetchSortRecords = async () => {
  //   axiosInstance
  //     .get(
  //       `/api/dashboard/doctor/vaccination/all-vaccination-records/${page}?sortBy=${sortByValue}`
  //     )
  //     .then((res) => {
  //       console.log(res);
  //       setMilkOverview(res?.data?.checkupDashboard);
  //       setAllRecords(res?.data?.checkupDashboard?.allReports);
  //     })
  //     .catch((err) => console.log(err))
  //     .finally(() => setSkeletonTableLoader(false));
  // };

  // const fetchFilterRecords = async () => {
  //   const queryParams = buildFilterQuery();
  //   axiosInstance
  //     .get(
  //       `/api/dashboard/doctor/vaccination/all-vaccination-records/${page}${
  //         queryParams ? `?${queryParams}` : ""
  //       }`
  //     )
  //     .then((res) => {
  //       console.log(res);
  //       setMilkOverview(res?.data?.checkupDashboard);
  //       setAllRecords(res?.data?.checkupDashboard?.allReports);
  //     })
  //     .catch((err) => console.log(err))
  //     .finally(() => setSkeletonTableLoader(false));
  // };

  // useEffect(() => {
  //   fetchInitialRecords();
  //   setSkeletonTableLoader(true);
  // }, []);

  // useEffect(() => {
  //   fetchSearchRecords();
  //   setSkeletonTableLoader(true);
  // }, [page, searchTerm]);

  // useEffect(() => {
  //   fetchSortRecords();
  //   setSkeletonTableLoader(true);
  // }, [page, sortByValue]);

  // useEffect(() => {
  //   fetchFilterRecords();
  //   setSkeletonTableLoader(true);
  // }, [page, filterState]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleApplyFilters = (newFilterState: FilterState) => {
    console.log("New filter state:", newFilterState);
    setFilterState(newFilterState);
    setPage(1);
  };

  const fetchingAllMilkRecords = () => {
    const queryParams = buildFilterQuery();

    axiosInstance
      .get(
        `/api/super-admin/fetch-all-employees/${page}?${queryParams.toString()}`
      ) // ✅ Use query string directly
      .then((res) => {
        setMilkOverview(res?.data?.allEmployeeDetails?.allEmployees);
        setAllRecords(res?.data?.allEmployeeDetails?.allEmployees);
      })
      .catch((err) => console.log(err))
      .finally(() => {
        setSkeletonTableLoader(false);
      });
  };

  useEffect(() => {
    fetchingAllMilkRecords();
    setSkeletonTableLoader(true);
  }, [page, sortByValue, filterState]);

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
            Employee Management
          </h1>
          <p className="text-[#39823E] text-[12px] xs:text-sm sm:text-base font-medium font-inter flex gap-1 items-center flex-wrap">
            <Link
              href="#"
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
              Employee Management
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
            onClick={() => setPopupAddEmployee(true)}
            className="flex items-center justify-center xs:gap-2 lg:gap-1 llg:gap-2 min-w-[220px] px-3 h-[44px] bg-primary text-white text-sm font-[500] rounded-lg cursor-pointer w-full"
          >
            <Image src={whitePlus} alt="add" width={20} className="w-5 h-5" />
            <p className="whitespace-nowrap">Add Employee</p>
          </div>
        </div>
      </div>
      {/* Cattle Table */}
      <div className="mt-6 overflow-x-auto">
        <div className="min-w-[900px] max-h-[600px] w-full">
          {/* Heading row */}
          <div className="grid grid-cols-[3fr_3fr_3fr_3fr_3fr_3fr_2fr] px-8 bg-[#39823E1A] py-3 text-heading text-[16px] whitespace-nowrap rounded-2xl mx-4 gap-3 font-[500]">
            {/* <p className="text-left"></p> */}
            <p className="text-left truncate" title="Emp ID">
              Emp ID
            </p>
            <p className="text-left truncate" title="Name">
              Name
            </p>
            <p className="text-left truncate" title="Mobile No">
              Mobile No
            </p>
            <p className="text-left truncate" title="Email">
              Email
            </p>
            <p className="text-left truncate" title="Role">
              Role
            </p>
            <p className="text-left truncate" title="Status">
              Status
            </p>
            <p className="text-left"></p>
          </div>

          {/* Data row */}
          {skeletonTableLoader
            ? Array.from({ length: 5 }).map((_, index) => (
              <div key={`skeleton-${index}`}>
                <div className="grid grid-cols-[3fr_3fr_3fr_3fr_3fr_3fr_2fr] px-8 py-3 text-[14px] whitespace-nowrap items-center mx-4 gap-3">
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
                    <Skeleton width={90} height={16} />
                  </div>

                  <div className="text-left max-w-[380px]">
                    <Skeleton width={90} height={16} />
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
            : sortedRecords?.length > 0 &&
            sortedRecords?.map((eachRecord: any) => {
              return (
                <div key={eachRecord.id}>
                  <div
                    className="grid grid-cols-[3fr_3fr_3fr_3fr_3fr_3fr_2fr] py-4 px-8 text-[#4A4A4A] text-[14px] whitespace-nowrap items-center mx-4 gap-3"
                    key={eachRecord.id}
                  >
                    <p
                      className="text-left truncate"
                      title={lowerExceptFirst(eachRecord?.id)}
                    >
                      {lowerExceptFirst(eachRecord?.id)}
                    </p>

                    {/* Cattle ID */}
                    <p
                      className="text-left truncate"
                      title={`${eachRecord?.name}`}
                    >
                      {eachRecord?.name}
                    </p>

                    <p
                      title={eachRecord.mobile}
                      className="text-left truncate text-ellipsis overflow-hidden max-w-[220px]"
                    >
                      {eachRecord.mobile}
                    </p>
                    {/* Date */}
                    <p
                      className="text-left truncate"
                      title={eachRecord.email}
                    >
                      {eachRecord.email}
                    </p>

                    {/* Prescription (with ellipsis) */}


                    <p
                      title={eachRecord.roleName}
                      className="text-left truncate text-ellipsis overflow-hidden max-w-[380px]"
                    >
                      {eachRecord.roleName}
                    </p>

                    {/* ✅ Clickable Status */}
                    <p
                      className="flex items-center gap-2 text-left truncate cursor-pointer select-none"
                      onClick={() => {
                        const newStatus =
                          eachRecord.status === "Active" ? "Inactive" : "Active";


                        setAllRecords((prev: any[]) => {
                          const updated = prev.map((rec) =>
                            rec.id === eachRecord.id ? { ...rec, status: newStatus } : rec
                          );


                          return updated.sort((a, b) => {
                            if (a.status === "Active" && b.status !== "Active") return -1;
                            if (a.status !== "Active" && b.status === "Active") return 1;
                            return 0;
                          });
                        });


                        axiosInstance
                          .put(`/api/user/${eachRecord.id}/status`, {
                            status: newStatus,
                          })
                          .catch((err) => {
                            console.error("Failed to update status:", err);
                          });
                      }}

                    >
                      <span
                        className={`w-3 h-3 rounded-full transition-colors ${eachRecord.status === "Active" ? "bg-green-500" : "bg-red-500"
                          }`}
                      ></span>
                      {eachRecord.status === "Active" ? "Active" : "Inactive"}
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
                      onView={() => {
                    
                        setActiveDropdownId(null); // close dropdown after click
                        setViewPopup(eachRecord.id)
                      }}


                      onEdit={() => handleEdit(eachRecord)}
                      onDelete={() => {
                        setIsModalOpen(true);
                        setRole(eachRecord.name);
                        setDeleteId(eachRecord.id);
                        setActiveDropdownId(null);
                      }}
                    />
                  </div>
                  <div className="w-full">
                    <hr className="border rounded-lg border-para opacity-20" />
                  </div>
                </div>
              );
            })}
        </div>
      </div>
      {deleteId && isModalOpen && (
        <PopupModal
          onClose={() => setIsModalOpen(false)}
          onConfirm={() => deleteRole(deleteId)}
          data={role}
        />
      )}

      {viewPopup &&
         
          <AddEmployeePopup
          data={formData}
          isEdit={true}
          onChange={handleAddEmployeeChange}
          onClose={() => {
            setPopupEditEmployee(false),
              setFormData({
                name: "",
                email: "",
                mobile: "",
                roleName: "",
                address: "",
                active: true,
              });
          }}
          onSubmit={handleEditEmployeeSubmit}
          loading={isLoading}
          nextWater={() => { }}
        />
         
          }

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
              className={`w-6 h-6 flex items-center justify-center rounded text-sm font-dmSans ${page === eachPage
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

      {isViewModalOpen && (
        <ViewEmployeePopup
          data={selectedRecord}
          onClose={() => setIsViewModalOpen(false)}
        />
      )}



      {popupAddEmployee && (
        <AddEmployeePopup
          data={formData}
          isEdit={false}
          onChange={handleAddEmployeeChange}
          onClose={() => setPopupAddEmployee(false)}
          onSubmit={handleAddEmployeeSubmit}
          loading={isLoading}
          nextWater={() => { }}
        />
      )}
      {popupEditEmployee && (
        <AddEmployeePopup
          data={formData}
          isEdit={true}
          onChange={handleAddEmployeeChange}
          onClose={() => {
            setPopupEditEmployee(false),
              setFormData({
                name: "",
                email: "",
                mobile: "",
                roleName: "",
                address: "",
                active: true,
              });
          }}
          onSubmit={handleEditEmployeeSubmit}
          loading={isLoading}
          nextWater={() => { }}
        />
      )}

      {/* {popupAddHealthVisible && (
        <AddVaccineRecordPopup
          data={feedData}
          detailPage={false}
          onChange={handleAddHealthChange}
          onClose={() => setPopupAddHealthVisible(false)}
          onSubmit={handleAddHealthSubmit}
          loading={isLoading}
        />
      )} */}
    </div>
  );
};

export default EmployeeManagementPage;
