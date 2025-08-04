import Image from "next/image";
import React, { useEffect, useState } from "react";
import close from "@/assets/cross-dark.png";
import arrow from "@/assets/cattle-dashboard-arrow.png";
import tick from "@/assets/animal-detail-tick.png";
import Select from "react-select";
import Link from "next/link";
import customStyles from "@/components/CustomStyles";
import axiosInstance from "@/app/common/axiosInstance";
import { toast } from "react-toastify";

interface FeedConsumptionData {
  cattleType: string;
  cattleName: string;
  doctorName: string;
  doctorPhone: string;
  date: string;
  prescription: string;
  description: string;
}

interface FeedConsumptionPopupProps {
  data: FeedConsumptionData;
  onChange: (updatedData: Partial<FeedConsumptionData>) => void;
  onClose: () => void;
  onSubmit: () => void;
  loading: boolean;
  detailPage?: boolean;
}

const AddCattleHealthPopup: React.FC<FeedConsumptionPopupProps> = ({
  data,
  onChange,
  onClose,
  onSubmit,
  loading,
  detailPage,
}) => {
  const [cattleIds, setCattleIds] = useState<string[]>([]);
  const cattleIdOptions = cattleIds.map((id) => ({
    value: id,
    label: id,
  }));
  const [feedNames, setFeedNames] = useState<string[]>([]);
  const cattleTypeOptions = [
    { value: "Cow", label: "Cow" },
    { value: "Buffalo", label: "Buffalo" },
    { value: "Goat", label: "Goat" },
  ];

  useEffect(() => {
    const fetchCattleIds = async () => {
      try {
        const response = await axiosInstance.get(
          "/api/dashboard/animal/all-cattle-names"
        );
        const ids = response.data?.allCattlesIds?.map(
          (item: { cattleName: string }) => item.cattleName
        );
        setCattleIds(ids || []);
      } catch (error) {
        console.error("Failed to fetch cattle IDs:", error);
      }
    };
    const fetchFeedNames = async () => {
      try {
        const response = await axiosInstance.get(
          "/api/dashboard/feed-stock/get-all-stock-names"
        );
        const ids = response.data?.allStockNames?.map(
          (item: { name: string }) => item.name
        );
        setFeedNames(ids || []);
      } catch (error) {
        console.error("Failed to fetch Feed names:", error);
      }
    };
    fetchFeedNames();
    fetchCattleIds();
  }, []);

  function sanitizeDoctorName(raw: string): string {
    // Only allow letters and spaces
    let v = raw.replace(/[^a-zA-Z\s]/g, "");

    // Collapse multiple spaces to one, but preserve a single space between words
    v = v.replace(/\s{2,}/g, " ");

    // Don't trim on input — allow users to type and move the cursor freely
    return v;
  }

  function sanitizeDoctorPhone(raw: string): string {
    // Allow only numbers and '+'
    let value = raw.replace(/[^\d+]/g, "");

    // Ensure '+' is only at the beginning and only once
    if (value.includes("+")) {
      value = "+" + value.replace(/\+/g, "").replace(/[^\d]/g, "");
    }

    // Limit to 13 characters max
    return value.slice(0, 13);
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center px-2 py-10 overflow-y-auto bg-black/30 backdrop-blur-sm">
      <div className="relative bg-white w-full max-w-[840px] rounded-2xl shadow-lg px-4 xs:px-6 sm:px-8 md:px-10 py-6 sm:py-8 md:py-10 flex flex-col gap-8">
        {/* Close button – Responsive position */}
        <button
          onClick={onClose}
          className="absolute text-gray-400 right-4 top-4 sm:right-6 sm:top-6 hover:text-gray-600"
        >
          <Image src={close} alt="close" width={20} height={20} />
        </button>

        {/* Heading and Breadcrumb */}
        <div className="mt-2 sm:mt-0">
          <h2 className="text-base sm:text-lg md:text-xl font-dmSans font-semibold text-[#4A4A4A]">
            Add Cattle Health Information
          </h2>
        </div>

        {/* Form Fields */}
        <div className="flex flex-col gap-8 max-h-[400px] overflow-y-auto">
          {/* Row 1 */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {/* Cattle Type */}
            <div className="flex flex-col">
              <label className="mb-2 text-sm font-medium text-gray-600">
                Cattle Type
              </label>
              <Select
                id="cattleType"
                options={cattleTypeOptions}
                isDisabled={detailPage}
                value={cattleTypeOptions.find(
                  (o) =>
                    o.value.toLowerCase() === data?.cattleType?.toLowerCase()
                )}
                onChange={(selectedOption) =>
                  onChange({ cattleType: selectedOption?.value || "" })
                }
                placeholder="Select Cattle Type"
                isClearable={false}
                isSearchable={true}
                noOptionsMessage={() => "No results found"}
                styles={{
                  ...customStyles(),
                  menuPortal: (base) => ({
                    ...base,
                    zIndex: 9999,
                  }),
                }}
                menuPortalTarget={
                  typeof window !== "undefined" ? document.body : null
                }
              />
            </div>

            {/* Cattle ID */}
            <div className="flex flex-col">
              <label className="mb-2 text-sm font-medium text-gray-600">
                Cattle ID
              </label>
              <Select
                options={cattleIdOptions}
                isDisabled={detailPage}
                value={cattleIdOptions.find(
                  (opt) => opt.value === data.cattleName
                )}
                onChange={(selectedOption) =>
                  onChange({ cattleName: selectedOption?.value || "" })
                }
                placeholder="Select Cattle ID"
                className="text-sm text-[#A4A4A4]"
                styles={{
                  ...customStyles(),
                  menuPortal: (base) => ({
                    ...base,
                    zIndex: 9999,
                  }),
                }}
                menuPortalTarget={
                  typeof window !== "undefined" ? document.body : null
                }
              />
            </div>

            {/* Check up Date */}
            <div className="flex flex-col">
              <label className="mb-2 text-sm font-medium text-gray-600">
                Check up Date
              </label>
              <input
                type="date"
                max={new Date().toISOString().split("T")[0]}
                value={data.date}
                onChange={(e) => onChange({ date: e.target.value })}
                className="w-full px-4 py-4 mt-2 text-sm placeholder:text-[#A4A4A4] bg-[#F5F5F5] rounded-lg border-none outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex flex-col">
              <label className="mb-3 text-sm font-medium text-gray-600">
                Doctor Name
              </label>
              <input
                type="text"
                maxLength={30} // UI guard (still keep it)
                value={data.doctorName}
                placeholder="Doctor Name"
                onChange={(e) =>
                  onChange({ doctorName: sanitizeDoctorName(e.target.value) })
                }
                onBlur={(e) => {
                  const cleaned = sanitizeDoctorName(e.target.value).trim(); // Trim on final blur
                  onChange({ doctorName: cleaned });
                }}
                className="w-full px-4 py-4 mt-2 placeholder:text-[#A4A4A4] text-sm bg-[#F5F5F5] rounded-lg border-none outline-none"
              />
            </div>
            <div className="flex flex-col">
              <label className="mb-3 text-sm font-medium text-gray-600">
                Doctor Number
              </label>
              <input
                type="tel"
                maxLength={13} // UI guard
                value={data.doctorPhone}
                placeholder="Doctor Number"
                onChange={(e) =>
                  onChange({ doctorPhone: sanitizeDoctorPhone(e.target.value) })
                }
                onBlur={(e) =>
                  onChange({ doctorPhone: sanitizeDoctorPhone(e.target.value) })
                }
                className="w-full px-4 py-4 mt-2 text-sm placeholder:text-[#A4A4A4] bg-[#F5F5F5] rounded-lg border-none outline-none"
              />
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Prescription */}
            <div className="flex flex-col">
              <label className="mb-2 text-sm font-medium text-gray-600">
                Prescription
              </label>
              <textarea
                rows={4}
                maxLength={250}
                placeholder="Prescription"
                value={data.prescription}
                onChange={(e) => onChange({ prescription: e.target.value })}
                className="w-full px-4 py-4 mt-2 text-sm placeholder:text-[#A4A4A4] bg-[#F5F5F5] rounded-lg resize-none border-none outline-none"
              />
            </div>

            {/* Description */}
            <div className="flex flex-col">
              <label className="mb-2 text-sm font-medium text-gray-600">
                Description
              </label>
              <textarea
                rows={4}
                maxLength={250}
                placeholder="Description"
                value={data.description}
                onChange={(e) => onChange({ description: e.target.value })}
                className="w-full px-4 py-4 mt-2 text-sm placeholder:text-[#A4A4A4] bg-[#F5F5F5] rounded-lg resize-none border-none outline-none"
              />
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex flex-wrap justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2 text-sm text-white bg-gray-700 rounded-lg"
          >
            ✕
          </button>
          <button
            onClick={onSubmit}
            disabled={loading}
            className="bg-[#39823E] gap-2 flex items-center border text-white text-sm px-4 py-3 rounded-lg hover:bg-[#2F6F34] font-medium"
          >
            <Image src={tick} alt="check" width={20} height={20} />
            <span>{loading ? "Adding..." : "Add Medical Record"}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddCattleHealthPopup;
