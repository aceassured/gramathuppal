"use client";

import arrow from "@/assets/cattle-dashboard-arrow.png";
import Image from "next/image";
import { useRouter } from "next/navigation";
import cross from "@/assets/animal-detail-cross.png";
import tick from "@/assets/animal-detail-tick.png";
import darkCross from "@/assets/cross-dark.png";
import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import RemoveUnderScore from "@/components/RemoveUnderScore";
import Select from "react-select";
import customStyles from "@/components/CustomStyles";
import axiosInstance from "@/app/common/axiosInstance";

export default function AddClafRecord({
  onCloseFeed,
  cattleName,
  fetchCalfInformation,
  type,
}: {
  onCloseFeed: () => void;
  cattleName: any;
  fetchCalfInformation: () => void;
  type: string;
}) {
  const router = useRouter();
  const [data, setData] = useState({
    cattleName: cattleName,
    calfId: "",
    birthDate: new Date().toISOString().split("T")[0],
    gender: "",
    healthStatus: "",
    weight: "",
  });

  const [loading, setLoading] = useState(false);

  const inputChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleChange = (key: string) => (option: any) => {
    setData((prev) => ({
      ...prev,
      [key]: option?.value || "",
    }));
  };

  // For select input values

  const gender = ["MALE", "FEMALE"];
  const healthStatus = ["HEALTHY", "INJURED"];

  const genderOptions = gender.map((item: string) => ({
    value: item,
    label: RemoveUnderScore(item),
  }));

  const healthStatusOptions = healthStatus.map((item: string) => ({
    value: item,
    label: RemoveUnderScore(item),
  }));

  // Submit handler
  const submitHandler = (e: React.FormEvent<HTMLFormElement>) => {
    setLoading(true);
    e.preventDefault();
    axiosInstance
      .post(`/api/dashboard/animal/add-new-calf`, data, {})
      .then((res) => {
        toast.success(res?.data?.message);
        setLoading(false);
        onCloseFeed();
        fetchCalfInformation();
      })
      .catch((err) => {
        console.log(err),
          setLoading(false),
          toast.error(err?.response?.data?.message || "Something went wrong!");
      });
  };

  const generateCalfId = (type: string) => {
    axiosInstance
      .get(`/api/dashboard/animal/generate-calfId/${type}`)
      .then((res) => setData({ ...data, calfId: res?.data?.calfId }))
      .catch((err) => toast.error(err?.response?.data?.message));
  };

  useEffect(() => {
    generateCalfId(type);
  }, []);

  return (
    <>
      <ToastContainer />
      <div className="flex items-start justify-between">
        <div className="w-[90%]">
          <h1 className="font-dmSans text-[20px] text-heading font-[600]">
            Calf Information
          </h1>
          {/* Naviagation menu */}
        </div>
        <div
          className="cursor-pointer w-[10%] flex justify-end"
          onClick={onCloseFeed}
        >
          <Image src={darkCross} alt="cross" className="w-[24px] h-auto" />
        </div>
      </div>

      {/* Input boxes */}
      <div className="max-h-[50vh] overflow-y-auto">
        <div className="flex flex-col gap-4 mt-4 ssm:flex-row">
          <div className="flex flex-col w-full">
            <label
              htmlFor="calfId"
              className="font-dmSans font-[500] text-[16px] text-heading cursor-pointer"
            >
              Calf ID
            </label>
            <input
              id="calfId"
              type="text"
              placeholder="Calf ID"
              className="bg-background text-sm font-[400] placeholder:text-para rounded-md border-none mt-1.5 py-[14px] pr-[8px] pl-[16px] cursor-pointer"
              required
              name="calfId"
              value={data?.calfId}
              disabled
            />
          </div>

          <div className="flex flex-col w-full">
            <label
              htmlFor="date"
              className="font-dmSans font-[500] text-[16px] text-heading cursor-pointer"
            >
              Birth Date
            </label>
            <input
              id="date"
              type="date"
              max={new Date().toISOString().split("T")[0]}
              className="bg-background text-sm font-[400] placeholder:text-para rounded-md border-none mt-1.5 py-[14px] pr-[8px] pl-[16px] cursor-pointer"
              placeholder="Select Date"
              required
              name="birthDate"
              value={data?.birthDate}
              onChange={inputChangeHandler}
            />
          </div>
        </div>

        <div className="flex flex-col grid-cols-3 gap-4 my-4 ssm:grid ssm:gap-x-6">
          <div className="flex flex-col">
            <label
              htmlFor="gender"
              className="font-dmSans font-[500] text-[16px] text-heading cursor-pointer"
            >
              Gender
            </label>
            <Select
              id="status"
              options={genderOptions}
              value={genderOptions.find((o) => o.value === data?.gender)}
              onChange={handleChange("gender")}
              placeholder="Gender"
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
              htmlFor="healthStatus"
              className="font-dmSans font-[500] text-[16px] text-heading cursor-pointer"
            >
              Health Status
            </label>
            <Select
              id="healthStatus"
              options={healthStatusOptions}
              value={healthStatusOptions.find(
                (o) => o.value === data?.healthStatus
              )}
              onChange={handleChange("healthStatus")}
              placeholder="Status"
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
              htmlFor="weight"
              className="font-dmSans font-[500] text-[16px] text-heading cursor-pointer"
            >
              Weight at Birth
            </label>
            {/* <input
            id="weight"
            type="text"
            placeholder="Weight"
            className="bg-background text-sm font-[400] placeholder:text-para rounded-md border-none mt-1.5 py-[14px] pr-[8px] pl-[16px]"
            required
            name="weight"
            value={data?.weight}
            onChange={inputChangeHandler}
          /> */}
            <input
              id="weight"
              type="text"
              name="weight"
              inputMode="decimal"
              placeholder="weight"
              value={data.weight}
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
                if (e.key === "." && !data.weight.includes(".")) {
                  return;
                }
                e.preventDefault();
              }}
              className="bg-[#F5F5F5] mt-2 w-full cursor-pointer text-[14px] placeholder:text-para rounded-md px-4 py-[14px] border-none"
            />
          </div>
        </div>
      </div>

      <form
        className="flex justify-end gap-2"
        onSubmit={submitHandler}
      >
        <div
          className="bg-[#4A4A4A] rounded-lg flex items-center px-2.5 cursor-pointer"
          onClick={onCloseFeed}
        >
          <Image src={cross} alt="cross" className="w-[18px] h-auto" />
        </div>
        <label
          htmlFor="submitBtn"
          className="bg-primary px-[12px] py-[10px] rounded-lg flex gap-1 items-center text-white cursor-pointer"
        >
          <Image src={tick} alt="cross" className="w-[18px] h-auto" />
          <p className="text-nowrap">
            {loading ? "Saving..." : "Save Information"}
          </p>
          <input type="submit" id="submitBtn" className="hidden" />
        </label>
      </form>
    </>
  );
}
