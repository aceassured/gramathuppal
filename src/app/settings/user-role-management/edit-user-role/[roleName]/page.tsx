"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import arrow from "@/assets/cattle-dashboard-arrow.png";
import cross from "@/assets/animal-detail-cross.png";
import tick from "@/assets/animal-detail-tick.png";
import axiosInstance from "@/app/common/axiosInstance";
import { toast } from "react-toastify";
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

type PermissionDetail = {
  id: number;
  roleName: string;
  moduleName: string;
  canView: boolean;
  canEdit: boolean;
  canDelete: boolean;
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

// Initial state
const defaultState: AccessState = {
  "View Access": {
    "Milk Production": true,
    "Cattle Management": true,
    "Health Management": true,
    "Feed Management": true,
    "Employee Management": true,
  },
  "Edit Access": {
    "Milk Production": true,
    "Cattle Management": false,
    "Health Management": true,
    "Feed Management": false,
    "Employee Management": true,
  },
  "Delete Access": {
    "Milk Production": true,
    "Cattle Management": false,
    "Health Management": false,
    "Feed Management": false,
    "Employee Management": true,
  },
};
const transformPermissionsToState = (permissionDetails: PermissionDetail[]): AccessState => {
  const state: AccessState = JSON.parse(JSON.stringify(defaultState)); // Deep copy
  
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
  const [access, setAccess] = useState<AccessState>(defaultState);
//   const [roleName, setRoleName] = useState(""); // new state for role name

 const [currentPage, setCurrentPage] = useState(1);

  const fetchingAllRecords = () => {
    setLoading(true);
    axiosInstance
      .get(`/api/super-admin/fetch-all-employees/${roleName}/${currentPage}`)
      .then((res) => {
        console.log(res.data);
        const specificRoleDetails = res?.data?.specificRoleDetails;
        // setAllRecords(specificRoleDetails);
        
        // Transform and set the permissions data
        if (specificRoleDetails?.permissionDetails) {
          const transformedState = transformPermissionsToState(specificRoleDetails.permissionDetails);
          setAccess(transformedState);
        }
      })
      .catch((err) => {
        console.log(err);
        // Reset to initial state on error
        setAccess(defaultState);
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

  const handleSubmit = async () => {
  if (!roleName.trim()) {
    toast.error("Role name is required.");
    return;
  }

  setLoading(true);

  // Convert access state to the required array of permissions
  const permissionsPayload = modules.map((mod) => ({
    moduleName: mod,
    canView: access["View Access"][mod],
    canEdit: access["Edit Access"][mod],
    canDelete: access["Delete Access"][mod],
  }));

  try {
    const response = await axiosInstance.post(
      "https://gramathupaal-backend.onrender.com/api/super-admin/add-permissions",
      {
        roleName,
        permissions: permissionsPayload,
      }
    );

    console.log("Success:", response.data);
    toast.success("Role Edited successfully.");
    // Optionally reset state here
    // setRoleName("");
    setAccess(defaultState);
    fetchingAllRecords();
  } catch (error) {
    console.error("Error adding role:", error);
    toast.error("Something went wrong.");
  } finally {
    setLoading(false);
  }
};
  return (
    <div className="bg-white flex flex-col gap-[30px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-11 py-6 sm:py-8 md:py-10 lg:py-[38px] rounded-[12px] sm:rounded-[16px] md:rounded-[20px]">
      <div className="flex justify-between llg:flex-row xs:flex-col xs:gap-2 llg:gap-0 ">
        <div className="flex flex-col gap-1 sm:gap-2">
          <h1 className="text-[#4A4A4A] text-[18px] xs:text-[20px] sm:text-[22px] md:text-[24px] lg:text-[26px] xl:text-[28px] font-semibold font-dmsans">
            Edit User Role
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
            <Link href="/settings/user-role-management" className="text-[#A4A4A4] hover:text-[#39823E] text-[12px] xs:text-sm sm:text-base font-medium font-inter">
              User Role Management
            </Link>
            <Image
              src={arrow}
              alt="arrow"
              width={16}
              className="w-auto h-auto"
            />
            <span className="text-[#39823E] text-[12px] xs:text-sm sm:text-base font-medium font-inter">
              Edit User Role
            </span>
          </p>
        </div>
        <div className="flex items-end justify-end gap-4 ml-auto">
          <Link href={"/settings/user-role-management"}
            className="bg-[#4A4A4A] rounded-lg flex items-center px-3 py-3 cursor-pointer"
          >
            <Image src={cross} alt="cross" className="w-[20px] h-auto" />
          </Link>
          <label
            htmlFor="submitBtn"
            onClick={handleSubmit}
            className="flex items-center gap-1 px-2.5 py-2.5 text-white rounded-lg cursor-pointer bg-primary"
          >
            <Image src={tick} alt="cross" className="w-[18px] h-auto" />
            <p>{loading ? "Editing..." : "Edit User Role"}</p>
            <input type="submit" id="submitBtn" className="hidden" />
          </label>
        </div>
      </div>
      <div className="flex flex-col gap-4 mt-[24px]">
        <label
          htmlFor="role"
          className="text-[#4A4A4A] text-[16px] font-inter font-medium"
        >
          Role Name
        </label>
        <input
          type="text"
          id="role"
          value={roleName}
          disabled
        //   onChange={(e) => setRoleName(e.target.value)}
          placeholder="Enter Role Name"
          className="bg-[#F8F8F8] max-w-[365px] border-none outline-none px-[16px] py-[14px] font-normal text-[14px] rounded-[8px] placeholder:text-[#A4A4A4]"
        />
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
          {permissions.map((perm) => (
            <div
              key={perm}
              className="grid grid-cols-[3fr_repeat(5,4fr)] border-b py-6 px-2 text-sm items-center"
            >
              <p className="text-[16px] font-semibold text-[#4A4A4A]">{perm}</p>
              {modules.map((mod) => (
                <div key={mod} className="flex justify-center">
                  <input
                    type="checkbox"
                    checked={access[perm][mod]}
                    onChange={() => togglePermission(perm, mod)}
                    className="w-[34px] h-[34px] text-[#6FCF97] cursor-pointer border-gray-300 rounded-[10px] form-checkbox"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default page;
