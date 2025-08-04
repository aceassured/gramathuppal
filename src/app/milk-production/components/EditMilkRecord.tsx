"use client";

import arrow from "@/assets/cattle-dashboard-arrow.png";
import Image from "next/image";
import { useRouter } from "next/navigation";
import cross from "@/assets/animal-detail-cross.png";
import tick from "@/assets/animal-detail-tick.png";
import darkCross from "@/assets/cross-dark.png";
import { useEffect, useState } from "react";
import Select from "react-select";
import customStyles from "@/components/CustomStyles";
import { toast } from "react-toastify";
import axiosInstance from "@/app/common/axiosInstance";

export default function EditMilkRecord({
  onEditMilk,
  editRecordData,
  fetchingAfterAddingNewMilkRecord,
}: {
  onEditMilk: () => void;
  editRecordData: any;
  fetchingAfterAddingNewMilkRecord: () => void;
}) {
  const API_URI = process.env.NEXT_PUBLIC_BACKEND_API_URI;
  const router = useRouter();

  const milkGrades = ["A1", "A2", "OneCowA1", "OneCowA2"];
  const [loading, setLoading] = useState(false);

  const milkGradeOptions = milkGrades.map((item) => ({
    value: item,
    label: item,
  }));

  const [data, setData] = useState({
    date: new Date(editRecordData?.date).toISOString().split("T")[0],
    cattleId: editRecordData?.cattleId,
    milkGrade: editRecordData?.milkGrade,
    morningMilk: editRecordData?.morningMilk,
    afternoonMilk: editRecordData?.afternoonMilk,
    eveningMilk: editRecordData?.eveningMilk,
  });

  const inputChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleChange = (key: string) => (option: any) => {
    setData((prev) => ({
      ...prev,
      [key]: option?.value || "",
    }));
  };
  const isEmpty = (value: string) => !value || value.trim() === "";
  const submitHandler = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    if (isEmpty(data.date)) {
      toast.error("Please select a date.");
      setLoading(false);
      return;
    }

    if (isEmpty(data.cattleId)) {
      toast.error("Please select a cattle ID.");
      setLoading(false);
      return;
    }

    if (isEmpty(data.milkGrade)) {
      toast.error("Please select milk grade.");
      setLoading(false);
      return;
    }

    if (
      isEmpty(data.morningMilk) &&
      isEmpty(data.afternoonMilk) &&
      isEmpty(data.eveningMilk)
    ) {
      toast.error(
        "Please enter at least one milk value (morning, afternoon, or evening)."
      );
      setLoading(false);
      return;
    }

    // Check if entered milk values are valid numbers (if not empty)
    if (
      (!isEmpty(data.morningMilk) && isNaN(Number(data.morningMilk))) ||
      (!isEmpty(data.afternoonMilk) && isNaN(Number(data.afternoonMilk))) ||
      (!isEmpty(data.eveningMilk) && isNaN(Number(data.eveningMilk)))
    ) {
      toast.error("Milk values must be valid numbers.");
      setLoading(false);
      return;
    }
    axiosInstance
      .put(
        `/api/dashboard/milk/update-specific-record/${editRecordData?.id}`,
        data
      )
      .then((res) => {
        fetchingAfterAddingNewMilkRecord();
        setLoading(false);
        toast.success(
          res?.data?.message || "Milk record updated successfully!"
        );
        onEditMilk();
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
        toast.error(err?.response?.data?.message || "Something went wrong!");
      });
  };

  return (
    <>
      <div className="flex items-start justify-between">
        <div className="w-[90%]">
          <h1 className="font-dmSans text-[20px] text-heading font-[600]">
            Edit Milk Production
          </h1>
        </div>
        <div
          className="cursor-pointer w-[10%] flex justify-end"
          onClick={onEditMilk}
        >
          <Image src={darkCross} alt="cross" className="w-[24px] h-auto" />
        </div>
      </div>

      {/* Input boxes */}

      <div className="grid xl:grid-cols-3 sm:grid-cols-2 gap-x-[26px] sm:gap-y-[26px] gap-4 sm:my-8 my-4  max-h-[400px] overflow-y-auto">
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
            className="bg-background text-sm font-[400] placeholder:text-para rounded-md border-none mt-1.5 py-[14px] pr-[8px] pl-[16px]"
            placeholder="Select Date"
            required
            name="date"
            value={data?.date}
            onChange={inputChangeHandler}
          />
        </div>

        <div className="flex flex-col">
          <label
            htmlFor="cattleId"
            className="font-dmSans font-[500] text-[16px] text-heading"
          >
            Cattle ID
          </label>
          <select
            id="cattleId"
            className="bg-background text-sm font-[400] placeholder:text-para rounded-md border-none mt-1.5 py-[14px] pr-[8px] pl-[16px]"
            required
            disabled
          >
            <option value={data?.cattleId}>{data?.cattleId}</option>
          </select>
        </div>

        <div className="flex flex-col">
          <label
            htmlFor="grade"
            className="font-dmSans font-[500] text-[16px] text-heading"
          >
            Milk Grade
          </label>
          {/* <select
            id="grade"
            className="bg-background text-sm font-[400] placeholder:text-para rounded-md border-none mt-1.5 py-[14px] pr-[8px] pl-[16px]"
            required
            name="milkGrade"
            value={data?.milkGrade}
            onChange={selectChangeHandler}
          >
            <option value="A1">A1</option>
            <option value="A2">A2</option>
            <option value="OneCowA1">OneCowA1</option>
            <option value="OneCowA2">OneCowA2</option>
          </select> */}
          <Select
            id="grade"
            options={milkGradeOptions}
            value={milkGradeOptions.find((o) => o.value === data?.milkGrade)}
            onChange={handleChange("milkGrade")}
            placeholder="Milk Grade"
            isClearable={false}
            isSearchable={true}
            noOptionsMessage={() => "No results found"}
            required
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
            htmlFor="morning-milk"
            className="font-dmSans font-[500] text-[16px] text-heading"
          >
            Morning Milk
          </label>
          <input
            id="morning-milk"
            type="text"
            placeholder="Milk Litres"
            className="bg-background text-sm font-[400] placeholder:text-para rounded-md border-none mt-1.5 py-[14px] pr-[8px] pl-[16px]"
            name="morningMilk"
            maxLength={6}
            value={data?.morningMilk}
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
              if (e.key === "." && !data.morningMilk.includes(".")) {
                return;
              }
              e.preventDefault();
            }}
          />
        </div>

        <div className="flex flex-col">
          <label
            htmlFor="afternoon-milk"
            className="font-dmSans font-[500] text-[16px] text-heading"
          >
            Afternoon Milk
          </label>
          <input
            id="afternoon-milk"
            type="text"
            inputMode="decimal"
            maxLength={6}
            placeholder="Milk Litres"
            className="bg-background text-sm font-[400] placeholder:text-para rounded-md border-none mt-1.5 py-[14px] pr-[8px] pl-[16px]"
            name="afternoonMilk"
            value={data?.afternoonMilk}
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
              if (e.key === "." && !data.afternoonMilk.includes(".")) {
                return;
              }
              e.preventDefault();
            }}
          />
        </div>

        <div className="flex flex-col">
          <label
            htmlFor="evening-milk"
            className="font-dmSans font-[500] text-[16px] text-heading"
          >
            Evening Milk
          </label>
          <input
            id="evening-milk"
            type="text"
            placeholder="Milk Litres"
            className="bg-background text-sm font-[400] placeholder:text-para rounded-md border-none mt-1.5 py-[14px] pr-[8px] pl-[16px]"
            name="eveningMilk"
            maxLength={6}
            value={data?.eveningMilk}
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
              if (e.key === "." && !data.eveningMilk.includes(".")) {
                return;
              }
              e.preventDefault();
            }}
          />
        </div>
      </div>

      <form className="flex justify-end gap-2" onSubmit={(e)=> loading ? e.preventDefault() : submitHandler}>
        <div
          className="bg-[#4A4A4A] rounded-lg flex items-center px-2.5 cursor-pointer"
          onClick={onEditMilk}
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
