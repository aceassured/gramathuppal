"use client";

import Image from "next/image";
import arrow from "@/assets/cattle-dashboard-arrow.png";
import cross from "@/assets/animal-detail-cross.png";
import tick from "@/assets/animal-detail-tick.png";
import imageUpload from "@/assets/image-upload.png";
import React, { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import { useParams, useRouter } from "next/navigation";
import RemoveUnderScore from "@/components/RemoveUnderScore";
import Select from "react-select";
import customStyles from "@/components/CustomStyles";
import axiosInstance from "@/app/common/axiosInstance";

const EditCattle = () => {
  const router = useRouter();
  const { cattleName } = useParams();

  const [cattleId,setCattleId] =  useState(
    Array.isArray(cattleName) ? cattleName[0] : cattleName
  );

  const [cattleDetails, setCattleDetails] = useState({}) as any;
  const [loading, setLoading] = useState(false);

  const API_URI = process.env.NEXT_PUBLIC_BACKEND_API_URI;

  const fetchAnimalDetails = () => {
    axiosInstance
      .get(`/api/dashboard/animal/specific-animal/${cattleName}`)
      .then((res) => setCattleDetails(res?.data?.animalDetails?.cattleDetails))
      .catch((err) => console.log(err));
  };

  const handleChange = (key: string) => (option: any) => {
    setData((prev) => ({
      ...prev,
      [key]: option?.value || "",
    }));
  };

  const generateCattleId = (type: string) => {
    axiosInstance
      .get(`/api/dashboard/animal/generate-cattleId/${type}`)
      .then((res) => setCattleId(res?.data?.cattleId))
      .catch((err) => toast.error(err?.response?.data?.message));
  };

  const typeChangeHandler = (key: string) => (option: any) => {
    setData((prev) => ({
      ...prev,
      [key]: option?.value || "",
    }));
    generateCattleId(option.value);
  };

  useEffect(() => {
    fetchAnimalDetails();
  }, []);

  const inseminationTypes = [
    "NATURAL_SERVICE",
    "ARTIFICIAL_INSEMINATION",
    "EMBRYO_TRANSFER",
    "IN_VITRO_FERTILIZATION",
    "UNKNOWN",
  ];

  const parentOrigin = [
    "FARM_OWNED",
    "FARM_BORN",
    "PURCHASED",
    "GOVT_BREEDING_CENTER",
    "PRIVATE_CENTER",
    "UNKNOWN",
  ];

  const breeds = [
    "KARAMPASU",
    "KANNI_ADU",
    "SALEM_BLACK",
    "TELLICHERRY",
    "KANGAYAM",
    "UMBLACHERY",
    "BARGUR",
    "HALLIKAR",
    "ONGOLE",
    "MURRAH",
    "SURTI",
    "MEHSANA",
    "LOCAL_NON_DESCRIPT",
  ];

  const helathEnumValues = ["HEALTHY", "INJURED"];

  const typesEnumValues = ["COW","BUFFALO","GOAT"]

  // Select component options with an array of objects

  const healthStatusOptions: any[] = helathEnumValues.map((item: string) => ({
    value: item,
    label: RemoveUnderScore(item),
  }));

  const typeOptions: any[] = typesEnumValues.map((item: string) => ({
    value: item,
    label: RemoveUnderScore(item),
  }));

  const fatherInseminationOptions: any[] = inseminationTypes.map(
    (item: string) => ({
      value: item,
      label: RemoveUnderScore(item),
    })
  );

  const parentOptions: any[] = parentOrigin.map((item: string) => ({
    value: item,
    label: RemoveUnderScore(item),
  }));

  const breedOptions: any[] = breeds.map((item) => ({
    value: item,
    label: RemoveUnderScore(item),
  }));


  const [data, setData] = useState({
    cattleName: cattleId,
    healthStatus: "",
    type: "",
    weight: "",
    snf: "",
    fatherInsemination: "",
    parent: "",
    breed: "",
    birthDate: "",
    farmEntry: "",
    purchaseAmount: "",
    vendorName: "",
  });

  useEffect(()=> {
    setData({...data,cattleName:cattleId})
  },[cattleId])

  useEffect(() => {
    if (Object.keys(cattleDetails).length > 0) {
      setData({
        cattleName: cattleId || "",
        healthStatus: cattleDetails?.healthStatus || "",
        type: cattleDetails?.type || "",
        weight: cattleDetails?.weight || "",
        snf: cattleDetails?.snf || "",
        fatherInsemination: cattleDetails?.fatherInsemination || "",
        parent: cattleDetails?.parent || "",
        breed: cattleDetails?.breed || "",
        birthDate: cattleDetails?.birthDate
          ? new Date(cattleDetails.birthDate).toISOString().slice(0, 10)
          : "",
        farmEntry: cattleDetails?.farmEntryDate
          ? new Date(cattleDetails.farmEntryDate).toISOString().slice(0, 10)
          : "",
        purchaseAmount: cattleDetails?.purchaseAmount || "",
        vendorName: cattleDetails?.vendorName || "",
      });
    }
  }, [cattleDetails]);

  // const [images, setImages] = useState([]) as any;

  const stringInputChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  // const fileChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   setImages([...images, e.target.files?.[0]]);
  // };

  // submit handler

  const sumbitHandler = (e: React.FormEvent<HTMLFormElement>) => {
    setLoading(true);
    e.preventDefault();

    axiosInstance
      .put(
        `${API_URI}/api/dashboard/animal/update-animal/${cattleDetails?.id}`,
        data
      )
      .then((res) => {
        toast.success(res?.data?.message)
        
        setTimeout(()=> {
          router.push(`/cattle-management/${cattleDetails?.cattleName}`)
        },1000)
      })
      .catch((err) => toast.error(err?.response?.data?.message))
      .finally(() => setLoading(false));
  };

  console.log(data)

  return (
    <>
      <ToastContainer />
      <form
        className="flex-1 px-8 py-8 overflow-hidden bg-white rounded-2xl"
        onSubmit={(e)=>loading ? e.preventDefault() : sumbitHandler}
      >
        <div className="flex flex-col items-start justify-between gap-4 lg:items-end lg:flex-row lg:gap-0">
          <div>
            <h1 className="font-dmSans text-[24px] xxs:text-[28px] text-[#4A4A4A] font-[600]">
              Edit Cattle
            </h1>
            <div className="overflow-x-auto whitespace-nowrap add-new-cattle-navigation-slide-bar sm:w-full">
              <div className="flex items-center gap-2 ">
                <p className="text-[#A4A4A4] text-[14px] xxs:text-[16px] font-[500]">
                  Dashboard
                </p>
                <Image src={arrow} alt="arrow" className="w-4 h-auto" />
                <p
                  className="text-[#A4A4A4] text-[14px] xxs:text-[16px] font-[500] hover:text-primary cursor-pointer"
                  onClick={() =>
                    router.push(`/cattle-management/${cattleName}`)
                  }
                >
                  Cattle Management
                </p>
                <Image src={arrow} alt="arrow" className="w-4 h-auto" />
                <p className="text-primary text-[14px] xxs:text-[16px] font-[500]">
                  Edit Cattle
                </p>
              </div>
            </div>
          </div>
          <div className="flex gap-2 ml-auto">
            <div
              className="bg-[#4A4A4A] rounded flex items-center px-2 cursor-pointer"
              onClick={() => router.push(`/cattle-management/${cattleName}`)}
            >
              <Image src={cross} alt="cross" className="w-[18px] h-auto" />
            </div>
            <label
              htmlFor="submitBtn"
              className="flex items-center gap-1 px-2 py-2 text-white rounded cursor-pointer bg-primary"
            >
              <Image src={tick} alt="cross" className="w-[18px] h-auto" />
              <p className="text-sm font-medium text-nowrap">
                {loading ? "Saving..." : "Save Information"}
              </p>
              <input type="submit" id="submitBtn" className="hidden" />
            </label>
          </div>
        </div>

        {/*  Cattle Identification */}
        <div className="my-8">
          <h1 className="text-heading font-dmSans text-[16px] xxs:text-[20px] font-[600]">
            Cattle Identification
          </h1>
          <p className="text-para text-[12px] xxs:text-[16px] font-[500]">
            Helps identify the animal uniquely
          </p>
          <div className="flex flex-col gap-4 mt-4 md:grid md:grid-cols-5 ssm:grid ssm:grid-cols-3">
            <div>
              <label
                htmlFor="id"
                className="text-heading font-dmSans text-[16px] font-[500] cursor-pointer"
              >
                Cattle ID *
              </label>
              <input
                id="id"
                type="text"
                placeholder="Enter Cattle ID"
                className=" bg-background mt-1.5 w-full cursor-pointer text-[14px] placeholder:text-para rounded-md px-2 py-[14px] border-none"
                required
                value={cattleId}
                disabled
              />
            </div>

            <div>
              <label
                htmlFor="healthStatus"
                className="text-heading font-dmSans text-[16px] font-[500] cursor-pointer"
              >
                Health Status *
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

            <div>
              <label
                htmlFor="type"
                className="text-heading font-dmSans text-[16px] font-[500] cursor-pointer"
              >
                Cattle Type *
              </label>
             <Select
                id="type"
                options={typeOptions}
                value={typeOptions.find((o) => o.value === data?.type)}
                onChange={typeChangeHandler("type")}
                placeholder="Type"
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

            <div>
              <label
                htmlFor="weight"
                className="text-heading font-dmSans text-[16px] font-[500] cursor-pointer"
              >
                Cattle Weight *
              </label>
              <input
                id="weight"
                type="text"
                name="weight"
                inputMode="decimal"
                placeholder="weight"
                value={data.weight}
                maxLength={10}
                onChange={(e) => {
                  const value = e.target.value;
                  if (value === "" || /^\d*\.?\d{0,2}$/.test(value)) {
                    stringInputChangeHandler(e);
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

            <div>
              <label
                htmlFor="snf"
                className="text-heading font-dmSans text-[16px] font-[500] cursor-pointer"
              >
                SNF% *
              </label>
              <input
                id="snf"
                name="snf"
                type="text"
                inputMode="decimal"
                placeholder="Enter SNF%"
                value={data.snf}
                maxLength={5}
                onChange={(e) => {
                  const value = e.target.value;
                  if (value === "" || /^\d*\.?\d{0,2}$/.test(value)) {
                    stringInputChangeHandler(e);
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
                  if (e.key === "." && !data.snf.includes(".")) {
                    return;
                  }
                  e.preventDefault();
                }}
                className="bg-[#F5F5F5] mt-2 w-full cursor-pointer text-[14px] placeholder:text-para rounded-md px-4 py-[14px] border-none"
              />
            </div>
          </div>
        </div>
        <hr className="border rounded-lg border-para opacity-20" />

        {/*  Breeding Info */}
        <div className="my-8">
          <h1 className="text-heading font-dmSans text-[16px] xxs:text-[20px] font-[600]">
            Breeding Info
          </h1>
          <p className="text-para text-[11px] xxs:text-[16px] font-[500]">
            Related to cattle’s family or insemination
          </p>

          <div className="flex flex-col gap-4 mt-4 md:flex md:flex-row md:gap-8 ssm:grid ssm:grid-cols-2 ssm:gap-8">
            {/* <div>
              <h3 className="text-heading font-dmSans text-[16px] font-[500] text-nowrap">
                {images.length === 0 ? "Upload" : "Uploaded"} Cattle Image{" "}
                {images.length === 0 ? (
                  "*"
                ) : (
                  <span
                    className="cursor-pointer text-primary"
                    title="upload count"
                  >
                    {images.length}
                  </span>
                )}
              </h3>
              <label
                className=" bg-background mt-1.5 w-full rounded-md flex gap-2 py-2.5 justify-center cursor-pointer"
                htmlFor="imageUpload"
              >
                <p className="text-sm text-para">Cattle Image</p>
                <Image
                  src={imageUpload}
                  alt="upload image"
                  className="w-[18px] h-auto"
                />
                <input
                  type="file"
                  multiple
                  id="imageUpload"
                  placeholder="Cattle Image"
                  className=" bg-background mt-1.5 w-full cursor-pointer text-[14px] text-para rounded-md p-2 border-none hidden"
                  required
                  onChange={fileChangeHandler}
                />
              </label>
            </div> */}

            <div className="max-w-[256px] w-full">
              <label
                htmlFor="fatherInsemination"
                className="text-heading font-dmSans text-[16px] font-[500] text-nowrap cursor-pointer"
              >
                Father Insemination *
              </label>
              <Select
                id="fatherInsemination"
                options={fatherInseminationOptions}
                value={fatherInseminationOptions.find(
                  (o) => o.value === data?.fatherInsemination
                )}
                onChange={handleChange("fatherInsemination")}
                placeholder="Select"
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

            <div className="max-w-[256px] w-full">
              <label
                htmlFor="parent"
                className="text-heading font-dmSans text-[16px] font-[500] cursor-pointer"
              >
                Parent *
              </label>
             <Select
                id="parent"
                options={parentOptions}
                value={parentOptions.find((o) => o.value === data?.parent)}
                onChange={handleChange("parent")}
                placeholder="Select Parent"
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

            <div className="max-w-[256px] w-full">
              <label
                htmlFor="breed"
                className="text-heading font-dmSans text-[16px] font-[500] cursor-pointer"
              >
                Breed *
              </label>
              <Select
                id="breed"
                options={breedOptions}
                value={breedOptions.find((o) => o.value === data?.breed)}
                onChange={handleChange("breed")}
                placeholder="Select Breed"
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
          </div>
        </div>
        <hr className="border rounded-lg border-para opacity-20" />

        <div className="flex xl:flex-row xl:gap-[54px] lg:flex-col md:flex-row flex-col gap-6 my-8">
          {/* Dates */}

          <div>
            <h1 className="text-heading font-dmSans text-[16px] xxs:text-[20px] font-[600]">
              Dates
            </h1>
            <p className="text-para text-[12px] xxs:text-[16px] font-[500]">
              Helps with tracking age and farm history
            </p>

            {/* Birth Details */}
            <div className="flex ssm:flex-row flex-col lg:gap-[54px] gap-6  mt-4">
              <div>
                <label
                  htmlFor="date"
                  className="text-heading font-dmSans text-[16px] font-[500] cursor-pointer"
                >
                  Birth Date *
                </label>
                <input
                  id="date"
                  type="date"
                  max={new Date().toISOString().split("T")[0]}
                  placeholder="Select Date"
                  className=" bg-background mt-1.5 w-full cursor-pointer text-[14px] placeholder:text-para rounded-md px-2 py-[14px] border-none"
                  required
                  name="birthDate"
                  value={data.birthDate}
                  onChange={stringInputChangeHandler}
                />
              </div>
              <div>
                <label
                  htmlFor="farmEntryDate"
                  className="text-heading font-dmSans text-[16px] font-[500] cursor-pointer"
                >
                  Farm Entry Date *
                </label>
                <input
                  id="farmEntryDate"
                  type="date"
                  max={new Date().toISOString().split("T")[0]}
                  placeholder="Select Date"
                  className=" bg-background mt-1.5 w-full cursor-pointer text-[14px] placeholder:text-para rounded-md px-2 py-[14px] border-none"
                  required
                  name="farmEntry"
                  value={data.farmEntry}
                  onChange={stringInputChangeHandler}
                />
              </div>
            </div>
          </div>

          {/* Purchase Details */}
          <div>
            <h3 className="text-heading font-dmSans text-[16px] xxs:text-[20px] font-[600]">
              Purchase Info
            </h3>
            <p className="text-para text-[12px] xxs:text-[16px] font-[500]">
              Financial tracking for this cattle
            </p>
            <div className="flex ssm:flex-row flex-col lg:gap-[72px] gap-6 mt-4">
              <div>
                <label
                  htmlFor="amount"
                  className="text-heading font-dmSans text-[16px] font-[500] cursor-pointer"
                >
                  Purchase Amount *
                </label>
                {/* <input
                  id="amount"
                  type="text"
                  placeholder="Purchase Amount"
                  className=" bg-background mt-1.5 w-full cursor-pointer text-[14px] placeholder:text-para rounded-md px-2 py-[14px] border-none"
                  required
                  name="purchaseAmount"
                  value={data.purchaseAmount}
                  onChange={stringInputChangeHandler}
                /> */}
                 <input
                  id="amount"
                  type="text"
                  placeholder="Purchase Amount"
                  className="bg-[#F5F5F5] mt-2 w-full cursor-pointer text-[14px] placeholder:text-para rounded-md px-4 py-[14px] border-none"
                  required
                  name="purchaseAmount"
                  value={data.purchaseAmount}
                  maxLength={10}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (value === "" || /^\d*\.?\d{0,2}$/.test(value)) {
                      stringInputChangeHandler(e);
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
                />
              </div>
              <div>
                <label
                  htmlFor="name"
                  className="text-heading font-dmSans text-[16px] font-[500] cursor-pointer"
                >
                  Vendor Name *
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Enter Name"
                  className=" bg-background mt-1.5 w-full cursor-pointer text-[14px] placeholder:text-para rounded-md px-2 py-[14px] border-none"
                  required
                  name="vendorName"
                  value={data.vendorName}
                  onChange={stringInputChangeHandler}
                />
              </div>
            </div>
          </div>
        </div>
      </form>
    </>
  );
};

export default EditCattle;

//Submit Handler for form data
/* const sumbitHandler = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  axios
  .put(`${API_URI}/api/dashboard/animal/update-animal/${cattleDetails?.id}`, data, {
    withCredentials: true,
  })
  .then((res) => console.log(res))
  .catch((err) => console.log(err));

  
  // const formData = new FormData();

  // formData.append("cattleName", data.cattleName);
  // formData.append("healthStatus", data.healthStatus);
  // formData.append("type", data.type);
  // formData.append("weight", data.weight);
  // formData.append("snf", data.snf);
  // formData.append("fatherInsemination", data.fatherInsemination);
  // formData.append("parent", data.parent);
  // formData.append("breed", data.breed);
  // formData.append("birthDate", data.birthDate);
  // formData.append("farmEntry", data.farmEntry);
  // formData.append("purchaseAmount", data.purchaseAmount);
  // formData.append("vendorName", data.vendorName);


    if (images.length < 2 || images.length > 2) {
    return toast.error("Maximum two images are allowed");
  }

  images.map((eachImage: File) => formData.append("images", eachImage));

 
}; */
