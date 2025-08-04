import Image from "next/image";
import React, { useEffect, useState } from "react";
import close from "@/assets/cross-dark.png";
import arrow from "@/assets/cattle-dashboard-arrow.png";
import tick from "@/assets/animal-detail-tick.png";
import Select from "react-select";
import Link from "next/link";
import customStyles from "@/components/CustomStyles";
import axiosInstance from "../common/axiosInstance";

interface WaterConsumptionData {
  cattleType: string;
  cattleId: string;
  session: string;
  consumedLitres: string;
  consumedDate: string;
}

interface WaterConsumptionPopupProps {
  data: WaterConsumptionData;
  onChange: (updatedData: Partial<WaterConsumptionData>) => void;
  onClose: () => void;
  onSubmit: () => void;
  isEdit?: boolean;
  loading: boolean;
  isDetailPage?: boolean
}

const WaterConsumptionPopup: React.FC<WaterConsumptionPopupProps> = ({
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
  console.log("data", data);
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

    fetchCattleIds();
  }, []);

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center px-2 py-10 overflow-y-auto bg-black/30 backdrop-blur-sm">
      <div className="relative bg-white w-full max-w-[840px] rounded-2xl shadow-lg px-4 xs:px-6 sm:px-8 md:px-10 py-6 sm:py-8 md:py-10 flex flex-col gap-8">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute text-gray-400 right-4 top-4 sm:right-8 sm:top-8 hover:text-gray-600"
        >
          <Image src={close} alt="close" width={24} height={24} />
        </button>

        {/* Header */}
        <div>
          <h2 className="text-lg font-dmSans font-semibold text-[#4A4A4A]">
            {isEdit ? "Edit" : "Add"} Cattle Water Consumption
          </h2>
        </div>

        {/* Form Fields */}
        <div className="flex flex-col gap-10 max-h-[300px] overflow-y-auto">
          {/* Row 1 */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex flex-col">
              <label className="mb-3 text-sm font-medium text-gray-600">
                Cattle Type
              </label>
              <Select
                id="cattleType"
                options={cattleTypeOptions}
                value={cattleTypeOptions.find(
                  (o) =>
                    o.value.toLowerCase() === data?.cattleType?.toLowerCase()
                )}
                isDisabled={isDetailPage}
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

            <div className="flex flex-col">
              <label className="mb-3 text-sm font-medium text-gray-600">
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
                className="text-sm placeholder:text-[#A4A4A4]"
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
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="flex flex-col">
              <label className="mb-3 text-sm font-medium text-gray-600">
                Session
              </label>
              <Select
                options={sessionOptions}
                value={sessionOptions.find((opt) => opt.value === data.session)}
                onChange={(selectedOption) =>
                  onChange({ session: selectedOption?.value || "" })
                }
                placeholder="Select Session"
                className="text-sm placeholder:text-[#A4A4A4]"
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
              <label className="mb-3 text-sm font-medium text-gray-600">
                Consumed Litres
              </label>

              <input
                type="text"
                name="consumedLitres"
                placeholder="Consumed Litres"
                value={data.consumedLitres}
                maxLength={8}
                onChange={(e) => {
                  const value = e.target.value;
                  if (value === "" || /^\d*\.?\d{0,2}$/.test(value)) {
                    onChange({ consumedLitres: value });
                  }
                }}
                onKeyDown={(e) => {
                  // Allow control/navigation keys
                  if (
                    [
                      "Backspace",
                      "Delete",
                      "ArrowLeft",
                      "ArrowRight",
                      "Tab",
                      "Enter",
                      "Home",
                      "End",
                    ].includes(e.key)
                  ) {
                    return;
                  }

                  // Allow digits 0-9
                  if (e.key >= "0" && e.key <= "9") {
                    return;
                  }

                  // Allow decimal point if not already present
                  if (e.key === "." && !data.consumedLitres.includes(".")) {
                    return;
                  }

                  // Block everything else
                  e.preventDefault();
                }}
                className="w-full px-4 py-4 mt-2 placeholder:text-[#A4A4A4] text-sm bg-[#F5F5F5] rounded-lg border-none outline-none"
              />
            </div>

            <div className="flex flex-col">
              <label className="mb-3 text-sm font-medium text-gray-600">
                Consumed Date
              </label>
              <input
                type="date"
                max={new Date().toISOString().split("T")[0]}
                value={
                  data.consumedDate || new Date().toISOString().split("T")[0]
                }
                onChange={(e) => onChange({ consumedDate: e.target.value })}
                className="w-full px-4 py-4 mt-2 text-sm placeholder:text-[#A4A4A4] bg-[#F5F5F5] rounded-lg border-none outline-none"
              />
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 pt-2">
          <button
            onClick={onClose}
            className="px-5 py-2 text-sm text-white bg-gray-700 rounded-lg"
          >
            ✕
          </button>
          <button
            onClick={onSubmit}
            disabled={loading}
            className="bg-[#39823E] gap-2 flex items-end border text-white text-sm px-[12px] py-[13px] rounded-[8px] hover:bg-[#2F6F34] font-medium"
          >
            <Image src={tick} alt="check" width={20} height={20} />
            <p>{loading ? "Saving..." : "Save Feed Info"}</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default WaterConsumptionPopup;
