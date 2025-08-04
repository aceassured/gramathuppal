import Image from "next/image";
import React, { useEffect, useState } from "react";
import close from "@/assets/cross-dark.png";
import arrow from "@/assets/cattle-dashboard-arrow.png";
import tick from "@/assets/animal-detail-tick.png";
import Select from "react-select";
import customStyles from "@/components/CustomStyles";
import axiosInstance from "@/app/common/axiosInstance";

interface FeedConsumptionData {
  cattleType: string;
  cattleId: string;
  date: string;
  name: string;
  notes: string;
  doctorName: string;
  doctorPhone: string;
}

interface FeedConsumptionPopupProps {
  data: FeedConsumptionData;
  onChange: (updatedData: Partial<FeedConsumptionData>) => void;
  onClose: () => void;
  onSubmit: () => void;
  isEdit?: boolean;
  loading: boolean;
  detailPage?: boolean;
}

const AddVaccineRecordPopup: React.FC<FeedConsumptionPopupProps> = ({
  data,
  onChange,
  onClose,
  onSubmit,
  isEdit,
  loading,
  detailPage,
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
  //   }),
  // };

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
    <div className="fixed inset-0 z-40 flex items-center justify-center px-2 bg-black/30 backdrop-blur-sm xs:px-4">
      <div className="bg-white flex flex-col gap-6 xs:gap-[28px] rounded-2xl w-full max-w-[840px] h-[90vh] xs:h-[750px] px-4 xs:px-6 sm:px-10 py-6 xs:py-[42px] relative overflow-hidden shadow-lg">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute text-gray-400 ssm:right-9 xs:right-4 top-4 xs:top-10 hover:text-gray-600"
        >
          <Image src={close} alt="close" width={24} height={24} />
        </button>

        {/* Header */}
        <div>
          <h2 className="text-base xs:text-lg font-dmSans font-semibold text-[#4A4A4A]">
            {isEdit ? "Edit" : "Add"} Vaccination Record
          </h2>
        </div>

        {/* Scrollable content */}
        <div className="flex flex-col gap-6 xs:gap-[28px] max-h-[60vh] xs:max-h-[580px] overflow-y-auto  pr-1">
          {/* Row 1: Cattle Type & Cattle ID */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex flex-col">
              <label className="mb-2 text-sm font-medium text-gray-600 xs:mb-3">
                Cattle Type
              </label>
              <Select
                id="cattleType"
                options={cattleTypeOptions}
                isDisabled={detailPage}
                value={cattleTypeOptions.find(
                  (o: any) =>
                    o.value.toLowerCase() === data?.cattleType?.toLowerCase()
                )}
                onChange={(selectedOption: any) =>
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

            <div className="flex flex-col">
              <label className="mb-2 text-sm font-medium text-gray-600 xs:mb-3">
                Cattle ID
              </label>
              <Select
                id="cattleId"
                options={cattleIdOptions}
                value={cattleIdOptions.find(
                  (opt: any) => opt.value === data.cattleId
                )}
                onChange={(selectedOption: any) =>
                  onChange({ cattleId: selectedOption?.value || "" })
                }
                isDisabled={detailPage}
                placeholder="Select Cattle ID"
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

          {/* Row 2: Doctor Name & Number */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex flex-col">
              <label className="mb-2 text-sm font-medium text-gray-600 xs:mb-3">
                Doctor Name
              </label>
              <input
                type="text"
                value={data.doctorName}
                placeholder="Doctor Name"
                maxLength={30}
                onChange={(e) =>
                  onChange({ doctorName: sanitizeDoctorName(e.target.value) })
                }
                onBlur={(e) => {
                  const cleaned = sanitizeDoctorName(e.target.value).trim(); // Trim on final blur
                  onChange({ doctorName: cleaned });
                }}
                // onChange={(e) => onChange({ doctorName: e.target.value })}
                className="w-full px-4 py-4 mt-2 placeholder:text-[#A4A4A4] text-sm bg-[#F5F5F5] rounded-lg border-none outline-none"
              />
            </div>

            <div className="flex flex-col">
              <label className="mb-2 text-sm font-medium text-gray-600 xs:mb-3">
                Doctor Number
              </label>
              <input
                type="tel"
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

          {/* Row 3: Vaccine Name & Date */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex flex-col">
              <label className="mb-2 text-sm font-medium text-gray-600 xs:mb-3">
                Vaccine Name
              </label>
              <input
                type="text"
                value={data.name}
                placeholder="Vaccine Name"
                maxLength={30}
                onChange={(e) =>
                  onChange({ name: sanitizeDoctorName(e.target.value) })
                }
                onBlur={(e) => {
                  const cleaned = sanitizeDoctorName(e.target.value).trim(); // Trim on final blur
                  onChange({ name: cleaned });
                }}
                className="w-full px-4 py-4 mt-2 text-sm placeholder:text-[#A4A4A4] bg-[#F5F5F5] rounded-lg border-none outline-none"
              />
            </div>

            <div className="flex flex-col">
              <label className="mb-2 text-sm font-medium text-gray-600 xs:mb-3">
                Vaccination Date
              </label>
              <input
                type="date"
                max={new Date().toISOString().split("T")[0]}
                value={data.date ? data.date.slice(0, 10) : ""}
                onChange={(e) => onChange({ date: e.target.value })}
                className="w-full px-4 py-4 mt-2 text-sm placeholder:text-[#A4A4A4] bg-[#F5F5F5] rounded-lg border-none outline-none"
              />
            </div>
          </div>

          {/* Row 4: Notes */}
          <div className="grid grid-cols-1">
            <div className="flex flex-col">
              <label className="mb-2 text-sm font-medium text-gray-600 xs:mb-3">
                Notes
              </label>
              <textarea
                placeholder="Write a note"
                value={data.notes}
                rows={5}
                maxLength={250}
                onChange={(e) => onChange({ notes: e.target.value })}
                className="w-full px-4 py-4 mt-2 text-sm placeholder:text-[#A4A4A4] bg-[#F5F5F5] rounded-lg resize-none border-none outline-none"
              />
            </div>
          </div>
        </div>

        {/* Footer buttons */}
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
            className="bg-[#39823E] gap-2 flex items-center border text-white text-sm px-[12px] py-[13px] rounded-[8px] hover:bg-[#2F6F34] font-medium"
          >
            <Image src={tick} alt="check" width={20} height={20} />
            <span className="xs:hidden xxs:block">
              {loading ? "Adding..." : "Add Check Info"}
            </span>
            <span className="xs:block xxs:hidden">
              {loading ? "Adding..." : "Add"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddVaccineRecordPopup;
