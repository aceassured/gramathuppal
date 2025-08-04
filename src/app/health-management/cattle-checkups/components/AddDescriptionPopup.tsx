import Image from "next/image";
import React, { useEffect, useState } from "react";
import close from "@/assets/cross-dark.png";
import arrow from "@/assets/cattle-dashboard-arrow.png";
import tick from "@/assets/animal-detail-tick.png";
import Link from "next/link";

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
  isEdit?: boolean;
  loading?: boolean;
}

const AddDescriptionPopup: React.FC<FeedConsumptionPopupProps> = ({
  data,
  onChange,
  onClose,
  onSubmit,
  isEdit,
  loading
}) => {

return (
  <div className="fixed inset-0 z-40 flex items-center justify-center px-4 pt-24 pb-8 overflow-y-auto bg-black/30 backdrop-blur-sm">
    <div className="bg-white flex flex-col gap-8 rounded-2xl w-full max-w-[461px] px-6 xs:px-8 sm:px-10 py-8 sm:py-10 relative shadow-lg">
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute text-gray-400 right-6 top-6 hover:text-gray-600"
      >
        <Image src={close} alt="close" width={24} height={24} />
      </button>

      {/* Header */}
      <div>
        <h2 className="text-lg sm:text-xl font-dmSans font-semibold text-[#4A4A4A]">
          {isEdit ? "Edit" : "Add"} Cattle Health Information
        </h2>
      </div>

      {/* Form Fields */}
      <div className="flex flex-col gap-6 xs:max-h-[300px] md:max-h-[600px] overflow-y-auto">
        {/* Checkup Date */}
        <div className="flex flex-col">
          <label className="mb-2 text-sm font-medium text-gray-600">
            Check-up Date
          </label>
          <input
            type="date"
            max={new Date().toISOString().split("T")[0]}
           value={data.date ? data.date.slice(0, 10) : ""}
            onChange={(e) => onChange({ date: e.target.value })}
            className="w-full px-4 py-3.5 text-sm placeholder:text-[#A4A4A4] bg-[#F5F5F5] rounded-lg border-none outline-none"
            // className="w-full px-4 py-3 text-sm placeholder:text-[#4A4A4A] bg-[#F5F5F5] rounded-lg border-none outline-none"
          />
        </div>

        {/* Prescription */}
        <div className="flex flex-col">
          <label className="mb-2 text-sm font-medium text-gray-600">
            Prescription
          </label>
          <textarea
            placeholder="Prescription"
            value={data.prescription}
            rows={4}
            maxLength={250}
            onChange={(e) => onChange({ prescription: e.target.value })}
            className="w-full px-4 py-3.5 text-sm placeholder:text-[#A4A4A4] bg-[#F5F5F5] rounded-lg resize-none border-none outline-none"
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
            className="w-full px-4 py-3.5 text-sm placeholder:text-[#A4A4A4] bg-[#F5F5F5] rounded-lg border-none resize-none outline-none"
          />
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
          className="bg-primary hover:bg-[#2F6F34] flex items-center gap-2 text-white text-sm px-4 py-3 rounded-lg font-medium"
        >
          <Image src={tick} alt="check" width={20} height={20} />
          {/* <span className="hidden sm:block">{(isEdit && !loading ? "Update" : "Add") || (isEdit && loading ? "Updating" : "Adding")} Medical Record</span> */}
          <span className="hidden sm:block">{isEdit && !loading ? "Update" : isEdit && loading ? "Updating" : "Adding"} Medical Record</span>
          <span className="sm:hidden">{isEdit && !loading ? "Update" : isEdit && loading ? "Updating" : "Adding"}</span>
        </button>
      </div>
    </div>
  </div>
);

};

export default AddDescriptionPopup;

