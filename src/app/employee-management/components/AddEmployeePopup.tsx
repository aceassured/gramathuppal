"use client";

import Image from "next/image";
import tick from "@/assets/animal-detail-tick.png";
import close from "@/assets/cross-dark.png";
import Select from "react-select";
import { useEffect, useState } from "react";
import customStyles from "@/components/CustomStyles";
import axiosInstance from "@/app/common/axiosInstance";

type EmployeeFormData = {
  name: string;
  email: string;
  mobile: string;
  roleName: string;
  address: string;
  active: boolean;
};

interface SelectIntakePopupProps {
  onClose: () => void;
  onChange: (updatedData: Partial<EmployeeFormData>) => void;
  nextWater: () => void;
  data: EmployeeFormData;
  isEdit?: boolean;
  onSubmit?: (e: React.FormEvent<HTMLFormElement>) => void | Promise<void>;
  loading?: boolean;
}

const AddEmployeePopup: React.FC<SelectIntakePopupProps> = ({
  onClose,
  onChange,
  nextWater,
  data,
  isEdit,
  onSubmit,
  loading,
}) => {
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    mobile: "",
  });

const [roleOptions, setRoleOptions] = useState<{ value: string; label: string }[]>([]);

  const nameRegex = /^[A-Za-z]+(?: [A-Za-z]+)*$/;
  const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/;
  const mobileRegex = /^[0-9]*$/;

  const validateAndSet = (field: keyof EmployeeFormData, value: string) => {
    let trimmedValue = value.trimStart();

    switch (field) {
      case "name":
        trimmedValue = trimmedValue
          .replace(/[^A-Za-z\s]/g, "")
          .replace(/\s{2,}/g, " ");
        if (!nameRegex.test(trimmedValue.trim())) {
          setErrors((prev) => ({ ...prev, name: "Invalid name format." }));
        } else {
          setErrors((prev) => ({ ...prev, name: "" }));
        }
        onChange({ name: trimmedValue });
        break;

      case "email":
        trimmedValue = trimmedValue.toLowerCase().replace(/\s/g, "");
        if (!emailRegex.test(trimmedValue)) {
          setErrors((prev) => ({ ...prev, email: "Invalid email format." }));
        } else {
          setErrors((prev) => ({ ...prev, email: "" }));
        }
        onChange({ email: trimmedValue });
        break;

      case "mobile":
        const digitsOnly = value.replace(/\D/g, "");
        if (!mobileRegex.test(digitsOnly)) {
          setErrors((prev) => ({
            ...prev,
            mobile: "Only numbers are allowed.",
          }));
        } else {
          setErrors((prev) => ({ ...prev, mobile: "" }));
        }
        onChange({ mobile: digitsOnly });
        break;

      case "address":
        onChange({ address: value.trimStart() });
        break;

      default:
        onChange({ [field]: value });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit?.(e);
  };

const fetchRoles = async () => {
  try {
    const response = await axiosInstance.get(`/api/super-admin/fetch-all-roles/1`);
    const roles = response.data?.roleDashboardData?.allRolesDetails || [];

    // Transform to React Select format
    const formattedRoles = roles.map((role: any) => ({
      value: role.name,
      label: role.name,
    }));

    setRoleOptions(formattedRoles);
  } catch (error) {
    console.error("Error fetching roles:", error);
    setRoleOptions([]);
  }
};

useEffect(() => {
  fetchRoles();
}, []);

return (
  <div className="fixed inset-0 z-40 flex items-center justify-center p-2 sm:p-4 bg-black/30 backdrop-blur-sm">
    <div className="bg-white rounded-[16px] sm:rounded-[24px] flex flex-col gap-4 sm:gap-6 w-full max-w-[95vw] sm:max-w-[700px] px-4 sm:px-6 lg:px-10 py-6 sm:py-10 lg:py-12 relative shadow-lg max-h-[95vh] overflow-y-auto">
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute z-10 text-gray-400 right-4 top-4 sm:right-6 sm:top-6 lg:right-10 lg:top-10 hover:text-gray-600"
      >
        <Image src={close} alt="close" width={20} height={20} className="sm:w-6 sm:h-6" />
      </button>

      {/* Title */}
      <h2 className="text-base sm:text-lg lg:text-xl font-semibold text-[#1A1A1A] pr-8">
        {isEdit ? "Edit" : "Add"} Employee
      </h2>

      {/* Form Inputs */}
      <div className="flex flex-col gap-3 sm:gap-4">
        {/* Name and Email Row */}
        <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
          <div className="flex flex-col w-full gap-2 sm:w-1/2">
            <label htmlFor="name" className="text-[#4A4A4A] text-sm sm:text-base">Name</label>
            <input
              type="text"
              name="name"
              id="name"
              value={data.name}
              maxLength={30}
              placeholder="Enter name"
              className="bg-[#F5F5F5] rounded-lg px-3 sm:px-4 py-3 sm:py-4 border-none outline-none placeholder:text-[#A4A4A4] text-sm font-normal font-inter"
              onChange={(e) => validateAndSet("name", e.target.value)}
            />
            {errors.name && (
              <p className="text-xs text-red-500 sm:text-sm">{errors.name}</p>
            )}
          </div>

          <div className="flex flex-col w-full gap-2 sm:w-1/2">
            <label htmlFor="email" className="text-[#4A4A4A] text-sm sm:text-base">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              value={data.email}
              placeholder="Enter email"
              className="bg-[#F5F5F5] rounded-lg px-3 sm:px-4 py-3 sm:py-4 border-none outline-none placeholder:text-[#A4A4A4] text-sm font-normal font-inter"
              onChange={(e) => validateAndSet("email", e.target.value)}
            />
            {errors.email && (
              <p className="text-xs text-red-500 sm:text-sm">{errors.email}</p>
            )}
          </div>
        </div>

        {/* Mobile and Role Row */}
        <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
          <div className="flex flex-col w-full gap-2 sm:w-1/2">
            <label htmlFor="mobile" className="text-[#4A4A4A] text-sm sm:text-base">Mobile No</label>
            <input
              type="text"
              name="mobile"
              id="mobile"
              value={data.mobile}
              placeholder="Enter mobile number"
              maxLength={10}
              className="bg-[#F5F5F5] rounded-lg px-3 sm:px-4 py-3 sm:py-4 border-none outline-none placeholder:text-[#A4A4A4] text-sm font-normal font-inter"
              onChange={(e) => validateAndSet("mobile", e.target.value)}
            />
            {errors.mobile && (
              <p className="text-xs text-red-500 sm:text-sm">{errors.mobile}</p>
            )}
          </div>

          <div className="flex flex-col w-full gap-2 sm:w-1/2">
            <label htmlFor="roleName" className="text-[#4A4A4A] text-sm sm:text-base">Role</label>
            <Select
              options={roleOptions}
              value={
                data.roleName
                  ? { value: data.roleName, label: data.roleName }
                  : null
              }
              onChange={(selectedOption) =>
                onChange({ roleName: selectedOption?.value || "" })
              }
              isDisabled={isEdit}
              placeholder="Select role name"
              className="text-sm  text-[#A4A4A4]"
              styles={{
                ...customStyles(),
                menuPortal: (base) => ({
                  ...base,
                  zIndex: 9999,
                }),
                control: (base, state) => ({
                  ...base,
                  minHeight: '44px',
                  '@media (min-width: 640px)': {
                    minHeight: '48px',
                  },
                  backgroundColor: '#F5F5F5',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '0 8px',
                //   '@media (min-width: 640px)': {
                //     padding: '0 12px',
                //   },
                }),
              }}
              menuPortalTarget={
                typeof window !== "undefined" ? document.body : null
              }
            />
          </div>
        </div>

        {/* Address Field */}
        <div className="flex flex-col gap-2">
          <label htmlFor="address" className="text-[#4A4A4A] text-sm sm:text-base">Address</label>
          <textarea
            name="address"
            id="address"
            rows={3}
            maxLength={150}
            value={data.address}
            onChange={(e) => validateAndSet("address", e.target.value)}
            placeholder="Enter address"
            className="bg-[#F5F5F5] rounded-lg px-3 sm:px-4 py-3 sm:py-4 border-none outline-none placeholder:text-[#A4A4A4] text-sm font-normal font-inter resize-none sm:rows-4"
          />
        </div>
      </div>

      {/* Submit Button */}
      <form className="flex justify-end pt-2" onSubmit={handleSubmit}>
        <button
          disabled={loading}
          type="submit"
          className="bg-[#39823E] gap-2 flex items-center border text-white text-sm px-4 py-3 rounded-lg hover:bg-[#2F6F34] font-medium min-w-[100px] sm:min-w-[120px] justify-center"
        >
          <Image src={tick} alt="check" width={16} height={16} className="sm:w-5 sm:h-5" />
          <span>{loading ? "Submiting..." : "Submit"}</span>
        </button>
      </form>
    </div>
  </div>
);
};

export default AddEmployeePopup;
