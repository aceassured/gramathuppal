import Image from "next/image";
import React, { useEffect, useState } from "react";
import close from "@/assets/cross-dark.png";
import arrow from "@/assets/cattle-dashboard-arrow.png";
import tick from "@/assets/animal-detail-tick.png";
import Select from "react-select";
import Link from "next/link";
import customStyles from "@/components/CustomStyles";
import axiosInstance from "../common/axiosInstance";

interface FeedConsumptionData {
  cattleType: string;
  cattleId: string;
  session: string;
  consumedLitres: string;
  consumedDate: string;
  feedName: string;
}

interface FeedConsumptionPopupProps {
  data: FeedConsumptionData;
  onChange: (updatedData: Partial<FeedConsumptionData>) => void;
  onClose: () => void;
  onSubmit: () => void;
  isEdit?: boolean;
  loading: boolean;
  isDetailPage?: boolean
}

const FeedConsumptionPopup: React.FC<FeedConsumptionPopupProps> = ({
  data,
  onChange,
  onClose,
  onSubmit,
  isEdit,
  loading,
  isDetailPage
}) => {
  const [cattleIds, setCattleIds] = useState<string[]>([]);
  const cattleIdOptions = cattleIds.map((id) => ({
    value: id,
    label: id,
  }));
  const [feedNames, setFeedNames] = useState<string[]>([]);
  const feedOptions = feedNames.map((id) => ({
    value: id,
    label: id,
  }));
  const cattleTypeOptions = [
    { value: "Cow", label: "Cow" },
    { value: "Buffalo", label: "Buffalo" },
    { value: "Goat", label: "Goat" },
  ];
  const sessionOptions = [
    { value: "Morning", label: "Morning" },
    { value: "Afternoon", label: "Afternoon" },
    { value: "Evening", label: "Evening" },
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
  //   const customStyles = {
  //   control: (base: any) => ({
  //     ...base,
  //     backgroundColor: "#F5F5F5",
  //     border: "none",
  //     borderRadius: "0.375rem", // rounded-md
  //     paddingTop: "4px", // reduced from 8px
  //     paddingBottom: "4px", // reduced from 8px
  //     paddingLeft: "8px",
  //     paddingRight: "8px",
  //     fontSize: "14px",
  //     boxShadow: "none",
  //     cursor: "pointer",
  //     marginTop: "2px", // reduced from 6px
  //     width: "100%",
  //     minHeight: "36px", // Reduce total height of control
  //     "&:hover": {
  //       border: "none",
  //     },
  //   }),
  //   option: (base: any, state: any) => ({
  //     ...base,
  //     backgroundColor: state.isSelected
  //       ? "#2563eb"
  //       : state.isFocused
  //       ? "#e0e7ff"
  //       : "white",
  //     color: state.isSelected ? "#F5F5F5" : "#1f2937",
  //     fontSize: "14px",
  //     cursor: "pointer",
  //     padding: "6px 10px", // reduced option height
  //     lineHeight: "1.2",
  //   }),
  //   placeholder: (base: any) => ({
  //     ...base,
  //     color: "#A4A4A4",
  //     fontSize: "14px",
  //   }),
  //   singleValue: (base: any) => ({
  //     ...base,
  //     fontSize: "14px",
  //     color: "#1f2937",
  //   }),
  //   input: (base: any) => ({
  //     ...base,
  //     fontSize: "14px",
  //   }),
  //   indicatorSeparator: () => ({
  //     display: "none",
  //   }),
  //   menu: (base: any) => ({
  //     ...base,
  //     zIndex: 50,
  //      maxHeight: "180px", // set the dropdown height
  //     overflowY: "auto",  // enable scroll
  //   }),
  // };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center px-2 py-10 overflow-y-auto bg-black/30 backdrop-blur-sm">
      <div className="relative bg-white w-full max-w-[840px] rounded-2xl shadow-lg px-4 xs:px-6 sm:px-8 md:px-10 py-6 sm:py-8 md:py-10 flex flex-col gap-8 ">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute text-gray-400 right-4 top-4 sm:right-8 sm:top-8 hover:text-gray-600"
        >
          <Image src={close} alt="close" width={24} height={24} />
        </button>

        {/* Header */}
        <div className="mt-6 sm:mt-0">
          <h2 className="text-base sm:text-lg font-dmSans font-semibold text-[#4A4A4A]">
            {isEdit ? "Edit" : "Add"} Cattle Feed Consumption
          </h2>
        </div>

        {/* Form Rows */}
        <div className="flex flex-col gap-10 max-h-[300px] overflow-y-auto">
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
                isDisabled={isDetailPage}
                noOptionsMessage={() => "No results found"}
                // styles={customStyles}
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
                value={cattleIdOptions.find(
                  (opt) => opt.value === data.cattleId
                )}
                isDisabled={isEdit || isDetailPage}
                onChange={(selectedOption) =>
                  onChange({ cattleId: selectedOption?.value || "" })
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

            {/* Feed Name */}
            <div className="flex flex-col">
              <label className="mb-2 text-sm font-medium text-gray-600">
                Feed Name
              </label>
              <Select
                options={feedOptions}
                value={feedOptions.find((opt) => opt.value === data.feedName)}
                onChange={(selectedOption) =>
                  onChange({ feedName: selectedOption?.value || "" })
                }
                placeholder="Select Feed Name"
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
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {/* Session */}
            <div className="flex flex-col">
              <label className="mb-2 text-sm font-medium text-gray-600">
                Session
              </label>
              <Select
                options={sessionOptions}
                value={sessionOptions.find((opt) => opt.value === data.session)}
                onChange={(selectedOption) =>
                  onChange({ session: selectedOption?.value || "" })
                }
                placeholder="Select Session"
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

            {/* Quantity */}
            <div className="flex flex-col">
              <label className="mb-2 text-sm font-medium text-gray-600">
                Consumed Quantity
              </label>
              <input
                type="text"
                inputMode="decimal"
                pattern="^\d*\.?\d{0,2}$"
                placeholder="Consumed Quantity"
                value={data.consumedLitres}
                maxLength={6}
                onChange={(e) => {
                  const value = e.target.value;
                  if (value === "" || /^\d*\.?\d{0,2}$/.test(value)) {
                    onChange({ consumedLitres: value });
                  }
                }}
                onKeyDown={(e) => {
                  const allowedKeys = [
                    "Backspace",
                    "Delete",
                    "ArrowLeft",
                    "ArrowRight",
                    "Tab",
                  ];
                  if (allowedKeys.includes(e.key)) {
                    return;
                  }
                  if (
                    e.key === " " ||
                    /[a-zA-Z]/.test(e.key) ||
                    (e.key === "." && data.consumedLitres.includes("."))
                  ) {
                    e.preventDefault();
                  }
                }}
                className="w-full px-4 py-4 mt-2 text-sm placeholder:text-[#A4A4A4] bg-[#F5F5F5] rounded-lg border-none outline-none"
              />
            </div>

            {/* Date */}
            <div className="flex flex-col">
              <label className="mb-2 text-sm font-medium text-gray-600">
                Consumed Date
              </label>
              <input
                type="date"
                value={
                  data.consumedDate || new Date().toISOString().split("T")[0]
                }
                max={new Date().toISOString().split("T")[0]}
                onChange={(e) => onChange({ consumedDate: e.target.value })}
                className="w-full px-4 py-4 mt-2 text-sm placeholder:text-[#A4A4A4] bg-[#F5F5F5] rounded-lg border-none outline-none"
              />
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2 text-sm text-white bg-gray-700 rounded-lg"
          >
            ✕
          </button>
          <button
            onClick={onSubmit}
            disabled={loading}
            className="bg-[#39823E] flex items-center gap-2 text-white text-sm px-4 py-3 rounded-lg hover:bg-[#2F6F34] font-medium"
          >
            <Image src={tick} alt="check" width={20} height={20} />
            <span>{loading ? "Saving..." : "Save Feed Info"}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeedConsumptionPopup;
