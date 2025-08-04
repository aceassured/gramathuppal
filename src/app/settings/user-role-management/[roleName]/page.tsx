"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import arrow from "@/assets/cattle-dashboard-arrow.png";
import cross from "@/assets/animal-detail-cross.png";
import tick from "@/assets/animal-detail-tick.png";
import search from "@/assets/search.png";
import RecentHealthCheckups from "../components/RecentHealthCheckups";
import Filter from "@/app/health-management/cattle-checkups/records/components/Filter";
import axiosInstance from "@/app/common/axiosInstance";
import { useParams } from "next/navigation";

type Module =
  | "Milk Production"
  | "Cattle Management"
  | "Health Management"
  | "Feed Management"
  | "Employee Management";

type Permission = "View Access" | "Edit Access" | "Delete Access";

// Define the structure of access state
type AccessState = {
  [P in Permission]: {
    [M in Module]: boolean;
  };
};

// Static arrays to render UI
const modules: Module[] = [
  "Milk Production",
  "Cattle Management",
  "Health Management",
  "Feed Management",
  "Employee Management",
];

const permissions: Permission[] = [
  "View Access",
  "Edit Access",
  "Delete Access",
];

// Initial empty state
const initialState: AccessState = {
  "View Access": {
    "Milk Production": false,
    "Cattle Management": false,
    "Health Management": false,
    "Feed Management": false,
    "Employee Management": false,
  },
  "Edit Access": {
    "Milk Production": false,
    "Cattle Management": false,
    "Health Management": false,
    "Feed Management": false,
    "Employee Management": false,
  },
  "Delete Access": {
    "Milk Production": false,
    "Cattle Management": false,
    "Health Management": false,
    "Feed Management": false,
    "Employee Management": false,
  },
};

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

type User = {
  id: string;
  name: string;
  mobile: string;
  roleName: string;
  active: boolean;
  [key: string]: any;
};

// API Response types
type PermissionDetail = {
  id: number;
  roleName: string;
  moduleName: string;
  canView: boolean;
  canEdit: boolean;
  canDelete: boolean;
};

type SpecificRoleDetails = {
  totalUsers: User[];
  permissionDetails: PermissionDetail[];
  totalPage: number;
  totalRecordsCount: number;
};

// Function to transform API response to component state
const transformPermissionsToState = (permissionDetails: PermissionDetail[]): AccessState => {
  const state: AccessState = JSON.parse(JSON.stringify(initialState)); // Deep copy
  
  permissionDetails.forEach((permission) => {
    const moduleName = permission.moduleName as Module;
    
    if (modules.includes(moduleName)) {
      state["View Access"][moduleName] = permission.canView;
      state["Edit Access"][moduleName] = permission.canEdit;
      state["Delete Access"][moduleName] = permission.canDelete;
    }
  });
  
  return state;
};

const page = () => {
  const params = useParams();
  const { roleName } = params as { roleName: string };
  const [loading, setLoading] = useState(false);
  const [access, setAccess] = useState<AccessState>(initialState);
  const [searchTerm, setSearchTerm] = useState("");
  const [allRecords, setAllRecords] = useState<SpecificRoleDetails | null>(null);
  const [filterState, setFilterState] = useState<FilterState>({
    selectedCows: [],
    fromDate: null,
    toDate: null,
  });
  const [currentPage, setCurrentPage] = useState(1);

  const fetchingAllRecords = () => {
    setLoading(true);
    axiosInstance
      .get(`/api/super-admin/fetch-all-employees/${roleName}/${currentPage}`)
      .then((res) => {
        console.log(res.data);
        const specificRoleDetails = res?.data?.specificRoleDetails;
        setAllRecords(specificRoleDetails);
        
        // Transform and set the permissions data
        if (specificRoleDetails?.permissionDetails) {
          const transformedState = transformPermissionsToState(specificRoleDetails.permissionDetails);
          setAccess(transformedState);
        }
      })
      .catch((err) => {
        console.log(err);
        // Reset to initial state on error
        setAccess(initialState);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchingAllRecords();
  }, [currentPage, roleName]);

  const togglePermission = (perm: Permission, module: Module) => {
    setAccess((prev) => ({
      ...prev,
      [perm]: {
        ...prev[perm],
        [module]: !prev[perm][module],
      },
    }));
  };

  const handleApplyFilters = (newFilterState: FilterState) => {
    console.log("New filter state:", newFilterState);
    setFilterState(newFilterState);
    setCurrentPage(1);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="flex flex-col gap-[30px]">
      <div className="bg-white flex flex-col gap-[30px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-11 py-6 sm:py-8 md:py-10 lg:py-[38px] rounded-[12px] sm:rounded-[16px] md:rounded-[20px]">
        <div className="flex justify-between lgg:flex-row xs:flex-col xs:gap-3 lgg:gap-0">
          <div className="flex flex-col gap-1 sm:gap-2">
            <h1 className="text-[#4A4A4A] text-[18px] xs:text-[20px] sm:text-[22px] md:text-[24px] lg:text-[26px] xl:text-[28px] font-semibold font-dmsans">
              User Role Management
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
              <Link
                href="/settings/user-role-management"
                className="text-[#A4A4A4] hover:text-[#39823E] text-[12px] xs:text-sm sm:text-base font-medium font-inter"
              >
                User Role Management
              </Link>
              <Image
                src={arrow}
                alt="arrow"
                width={16}
                className="w-auto h-auto"
              />
              <span className="text-[#39823E] text-[12px] xs:text-sm sm:text-base font-medium font-inter">
                {roleName}
              </span>
            </p>
          </div>
          <div className="flex items-end justify-end gap-4 xs:flex-col xxs:flex-row">
            <div className="flex items-center px-3 h-[44px] bg-white border border-para rounded-lg sm:min-w-[180px] xxs:max-w-[200px] w-full ">
              <input
                type="text"
                placeholder="Search ID"
                value={searchTerm}
                onChange={handleSearchChange}
                className="w-full pr-2 text-sm bg-transparent border-none outline-none text-para"
              />
              <Image src={search} alt="search" width={18} className="w-4 h-4" />
            </div>
            <div className="w-full xxs:min-w-[173px] xxs:max-w-[173px] h-[44px]">
              <Filter
                filterState={filterState}
                onApplyFilters={handleApplyFilters}
              />
            </div>
          </div>
        </div>

        <div className="mt-[24px] flex xs:flex-col xxs:flex-row xs:gap-4 xxs:gap-[72px]">
          <div className="flex flex-col gap-[14px]">
            <p className="font-medium text-[16px] font-inter text-[#4A4A4A]">
              Role Name
            </p>
            <p className="font-medium text-[20px] font-inter text-[#4A4A4A]">
              {roleName} User
            </p>
          </div>
          <div className="flex flex-col gap-[14px]">
            <p className="font-medium text-[16px] font-inter text-[#4A4A4A]">
              No of User
            </p>
            <p className="font-medium text-[20px] font-inter text-[#4A4A4A]">
              {loading ? "Loading..." : (allRecords?.totalUsers?.length || 0)}
            </p>
          </div>
        </div>

        <div className="overflow-x-auto mt-[6px]">
          <div className="min-w-[1088px] w-full">
            {/* Heading row */}
            <div className="grid grid-cols-[3fr_repeat(5,4fr)] bg-[#F1F6F2] py-5 px-2 text-center text-heading text-[14px] font-medium rounded-[20px]">
              <p></p>
              {modules.map((mod) => (
                <p
                  key={mod}
                  className="text-[16px] text-[#4A4A4A] font-medium truncate"
                  title={mod}
                >
                  {mod}
                </p>
              ))}
            </div>

            {/* Permission rows */}
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <p className="text-[#4A4A4A]">Loading permissions...</p>
              </div>
            ) : (
              permissions.map((perm) => (
                <div
                  key={perm}
                  className="grid grid-cols-[3fr_repeat(5,4fr)] border-b py-6 px-2 text-sm items-center"
                >
                  <p className="text-[16px] font-semibold text-[#4A4A4A]">
                    {perm}
                  </p>
                  {modules.map((mod) => (
                    <div key={mod} className="flex justify-center">
                      <div
                        // onClick={() => togglePermission(perm, mod)}
                        className={`${
                          access[perm][mod] ? "bg-[#6FCF97]" : "bg-[#E07272]"
                        } rounded-xl w-[34px] h-[34px] flex items-center justify-center transition-colors duration-200`}
                      >
                        <Image
                          src={access[perm][mod] ? tick : cross}
                          alt={access[perm][mod] ? "Allowed" : "Denied"}
                          className="w-6 h-6"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
      
      <div className="bg-white flex flex-col max-h-[700px] gap-[30px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-11 py-6 sm:py-8 md:py-10 lg:py-[38px] rounded-[12px] sm:rounded-[16px] md:rounded-[20px]">
        <RecentHealthCheckups data={allRecords?.totalUsers} />
      </div>
    </div>
  );
};

export default page;