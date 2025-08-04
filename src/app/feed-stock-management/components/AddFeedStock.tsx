"use client";

import arrow from "@/assets/cattle-dashboard-arrow.png";
import Image from "next/image";
import { useRouter } from "next/navigation";
import cross from "@/assets/animal-detail-cross.png";
import tick from "@/assets/animal-detail-tick.png";
import darkCross from "@/assets/cross-dark.png";
import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import Select from "react-select";
import customStyles from "@/components/CustomStyles";
import axiosInstance from "@/app/common/axiosInstance";

const units = ["KG", "PIECES", "PACKETS"];

const unitOptions = [
  { value: "KG", label: "KG" },
  { value: "PIECES", label: "PIECES" },
  { value: "PACKETS", label: "PACKETS" },
];


export default function AddFeedStockRecord({
  onAddMilk,
  fetchAllMilkRecords,
}: {
  onAddMilk: () => void;
  fetchAllMilkRecords: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const getToday = () => {
    const today = new Date();
    return today.toISOString().split("T")[0]; // returns "YYYY-MM-DD"
  };

  const [data, setData] = useState({
    name: "",
    date: getToday(),
    unit: "",
    quantity: "",
    notes: "",
  });

  const inputChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    const sanitizedValue = name === "name" ? sanitizeFeedName(value) : value;

    setData((prev) => ({
      ...prev,
      [name]: sanitizedValue,
    }));
  };

  const selectChangeHandler = (e: {
    target: { name: string; value: string };
  }) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

const submitHandler = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setLoading(true);

  // Frontend validation
  if (!data.name.trim()) {
    toast.error("Please enter feed name.");
    setLoading(false);
    return;
  }

  if (!data.date) {
    toast.error("Please select a date.");
    setLoading(false);
    return;
  }

  if (!data.unit.trim()) {
    toast.error("Please select unit.");
    setLoading(false);
    return;
  }

  if (!data.quantity || isNaN(Number(data.quantity))) {
    toast.error("Please enter a valid quantity.");
    setLoading(false);
    return;
  }
  axiosInstance
    .post(`/api/dashboard/feed-stock/add-new`, data)
    .then((res) => {
      console.log(res);
      toast.success(res?.data?.message || "Feed stock added successfully!");
      onAddMilk();
      fetchAllMilkRecords();
    })
    .catch((err) => {
      console.log(err);
      toast.error(err?.response?.data?.message || "Something went wrong!");
    })
    .finally(() => {
      setLoading(false);
    });
};


  function sanitizeFeedName(raw: string): string {
    // Only allow letters and spaces
    let v = raw.replace(/[^a-zA-Z\s]/g, "");

    // Collapse multiple spaces to one, but preserve a single space between words
    v = v.replace(/\s{2,}/g, " ");

    // Don't trim on input — allow users to type and move the cursor freely
    return v;
  }

  return (
    <>
      <div className="flex items-start justify-between">
        <div className="w-[90%]">
          <h1 className="font-dmSans text-[20px] text-heading font-[600]">
            Add New Feed Item
          </h1>
        </div>
        <div
          className="cursor-pointer w-[10%] flex justify-end"
          onClick={onAddMilk}
        >
          <Image src={darkCross} alt="cross" className="w-[24px] h-auto" />
        </div>
      </div>

      {/* Input boxes */}
      <div className="h-[50vh] overflow-y-auto">
        <div className="grid xl:grid-cols-2 sm:grid-cols-2 gap-x-[26px] sm:gap-y-[26px] gap-4 sm:mt-6 mt-4">
          <div className="flex flex-col">
            <label
              htmlFor="name"
              className="font-dmSans font-[500] text-[16px] text-heading"
            >
              Feed Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="Feed name"
              className="bg-background text-sm font-[400] placeholder:text-[#A4A4A4] rounded-md border-none mt-3 py-4 pr-[8px] pl-[16px]"
              required
              name="name"
              maxLength={50}
              value={data?.name}
              onChange={inputChangeHandler}
            />
          </div>

          <div className="flex flex-col">
            <label
              htmlFor="date"
              className="font-dmSans font-[500] text-[16px] text-heading"
            >
              Date
            </label>
            <input
              id="date"
              type="date"
              max={new Date().toISOString().split("T")[0]}
              className="bg-background text-sm font-[400] placeholder:text-[#A4A4A4] rounded-md border-none mt-3 py-4 pr-[8px] pl-[16px]"
              placeholder="Select Date"
              required
              name="date"
              value={data?.date || new Date().toISOString().split("T")[0]}
              onChange={inputChangeHandler}
            />
          </div>

          <div className="flex flex-col">
            <label
              htmlFor="unit"
              className="font-dmSans font-[500] text-[16px] text-heading"
            >
              Inventory Unit
            </label>
            <Select
              id="unit"
              name="unit"
              options={unitOptions}
              value={unitOptions.find((opt) => opt.value === data.unit)}
              onChange={(selectedOption) => {
                if (selectedOption) {
                  selectChangeHandler({
                    target: {
                      name: "unit",
                      value: selectedOption.value,
                    },
                  });
                }
              }}
              className="mt-1.5 text-sm font-[400]"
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
            <label
              htmlFor="quantity"
              className="font-dmSans font-[500] text-[16px] text-heading"
            >
              Quantity
            </label>
            <input
              id="quantity"
              type="text"
              placeholder="Quantity"
              className="bg-background text-sm font-[400] no-spinner placeholder:text-[#A4A4A4] rounded-md border-none mt-3 py-4 pr-[8px] pl-[16px]"
              required
              name="quantity"
              inputMode="decimal"
              value={data.quantity}
              maxLength={6}
              onChange={(e) => {
                const value = e.target.value;
                if (value === "" || /^\d*\.?\d{0,2}$/.test(value)) {
                  inputChangeHandler(e);
                }
              }}
              onKeyDown={(e) => {
                const allowedKeys = [
                  "Backspace",
                  "Delete",
                  "ArrowLeft",
                  "ArrowRight",
                  "Tab",
                  "Enter",
                ];
                if (allowedKeys.includes(e.key)) {
                  return;
                }
                if (/^\d$/.test(e.key)) {
                  return;
                }
                if (e.key === "." && !data.quantity.includes(".")) {
                  return;
                }
                e.preventDefault();
              }}
            />
          </div>
        </div>

        <div className="flex flex-col my-[26px]">
          <label
            htmlFor="notes"
            className="font-dmSans font-[500] text-[16px] text-heading"
          >
            Notes
          </label>
          <textarea
            id="notes"
            className="bg-background text-sm font-[400] placeholder:text-[#A4A4A4] rounded-md border-none mt-3"
            rows={4}
            placeholder="Notes"
            required
            maxLength={250}
            value={data?.notes}
            onChange={(e) => setData({ ...data, notes: e.target.value })}
          />
        </div>
      </div>

      <form className="flex justify-end gap-2 mt-4" onSubmit={submitHandler}>
        <div
          className="bg-[#4A4A4A] rounded-lg flex items-center px-2.5 cursor-pointer"
          onClick={onAddMilk}
        >
          <Image src={cross} alt="cross" className="w-[18px] h-auto" />
        </div>
        <label
          htmlFor="submitBtn"
          className="bg-primary px-[12px] py-[10px] rounded-lg flex gap-1 items-center text-white cursor-pointer"
        >
          <Image src={tick} alt="cross" className="w-[18px] h-auto" />
          <p className="text-nowrap">{loading ? "Saving..." : "Save Information"}</p>
          <input type="submit" id="submitBtn" className="hidden" />
        </label>
      </form>
    </>
  );
}
