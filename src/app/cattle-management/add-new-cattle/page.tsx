"use client";

import Image from "next/image";
import arrow from "@/assets/cattle-dashboard-arrow.png";
import cross from "@/assets/animal-detail-cross.png";
import tick from "@/assets/animal-detail-tick.png";
import imageUpload from "@/assets/image-upload.png";
import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import { useRouter } from "next/navigation";
import Select from "react-select";
import RemoveUnderScore from "@/components/RemoveUnderScore";
import customStyles from "@/components/CustomStyles";
import axiosInstance from "@/app/common/axiosInstance";
import PopupModal from "@/app/common/ConfirmationModal";

interface CattleImage {
  file: File;
  url: string;
  id: number;
}

const AddNewCattle = () => {
  const router = useRouter();

  const [cattleId, setCattleId] = useState("");
  const [showConfirmPopup, setShowConfirmPopup] = useState(false);
  const [loading, setLoading] = useState(false);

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

  const typesEnumValues = ["COW", "BUFFALO", "GOAT"];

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

  // For setting the changed data in state
  const [data, setData] = useState({
    cattleName: "",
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
  const [images, setImages] = useState<CattleImage[]>([]);

  const stringInputChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    // if (e.target.name === "vendorName") sanitizeVendorName(e.target.value);
    // setData({ ...data, [e.target.name]: e.target.value });
    const sanitizedValue = e.target.name === "vendorName" ? sanitizeVendorName(e.target.value) : e.target.value;

    setData((prev) => ({
      ...prev,
      [e.target.name]: sanitizedValue,
    }));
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

  const fileChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (images.length + files.length <= 2) {
      const newImages: CattleImage[] = files.map((file) => ({
        file: file,
        url: URL.createObjectURL(file),
        id: Date.now() + Math.random(),
      }));
      setImages([...images, ...newImages]);
    }
    // Clear the input
    e.target.value = "";
  };

  const removeImage = (imageId: number): void => {
    setImages(images.filter((img) => img.id !== imageId));
  };

  // submit handler
  const sumbitHandler = (e: React.FormEvent<HTMLFormElement>) => {
    setLoading(true);
    e.preventDefault();
    const formData = new FormData();

    formData.append("cattleName", cattleId);
    formData.append("healthStatus", data.healthStatus);
    formData.append("type", data.type);
    formData.append("weight", data.weight);
    formData.append("snf", data.snf);
    formData.append("fatherInsemination", data.fatherInsemination);
    formData.append("parent", data.parent);
    formData.append("breed", data.breed);
    formData.append("birthDate", data.birthDate);
    formData.append("farmEntry", data.farmEntry);
    formData.append("purchaseAmount", data.purchaseAmount);
    formData.append("vendorName", data.vendorName);

    if (images.length !== 2) {
      return () => {
        toast.error("Exactly two images are required");
        setLoading(false);
      };
    }

    // Fixed: Access the 'file' property of each CattleImage object
    images.forEach((cattleImage: CattleImage) => {
      formData.append("images", cattleImage.file);
    });

    axiosInstance
      .post(`/api/dashboard/animal/add-animal`, formData)
      .then((res) => {
        toast.success(res?.data?.message);
        setLoading(false);
        setTimeout(() => {
          router.push("/cattle-management");
        }, 1000);
      })
      .catch((err) => {
        toast.error(err?.response?.data?.message), setLoading(false);
      });
  };

    function sanitizeVendorName(raw: string): string {
    // Only allow letters and spaces
    let v = raw.replace(/[^a-zA-Z\s]/g, "");

    // Collapse multiple spaces to one, but preserve a single space between words
    v = v.replace(/\s{2,}/g, " ");

    // Don't trim on input — allow users to type and move the cursor freely
    return v;
  }

  return (
    <>
      <ToastContainer />
      <form
        className="flex-1 px-4 py-5 overflow-hidden bg-white lg:px-8 rounded-2xl ssm:px-8 ssm:py-8"
        onSubmit={sumbitHandler}
      >
        <div className="flex flex-col items-start justify-between gap-2 lg:items-end lg:flex-row lg:gap-0">
          <div className="w-full xxs:w-fit">
            <h1 className="font-dmSans text-[24px] xxs:text-[28px] text-[#4A4A4A] font-[600]">
              Add New Cattle
            </h1>
            <div className="overflow-x-auto">
              <div className="flex items-center gap-2 text-nowrap">
                {/* <p className="text-[#A4A4A4] text-[16px] font-[500]">
 Dashboard
 </p>
 <Image src={arrow} alt="arrow" className="w-4 h-auto" /> */}
                <p
                  className="text-[#A4A4A4] text-[16px] font-[500] hover:text-primary cursor-pointer"
                  onClick={() => router.push("/cattle-management")}
                >
                  Cattle Management
                </p>
                <Image src={arrow} alt="arrow" className="w-4 h-auto" />
                <p className="text-primary text-[16px] font-[500]">
                  Add New Cattle
                </p>
              </div>
            </div>
          </div>
          <div className="flex gap-2 ml-auto">
            <div
              className="bg-[#4A4A4A] rounded-lg flex items-center px-2 py-2 xxs:px-3 xxs:py-2.5 cursor-pointer"
              onClick={(e) =>
                loading ? e.preventDefault() : setShowConfirmPopup(true)
              }
            >
              <Image src={cross} alt="cross" className="w-[18px] h-auto" />
            </div>
            <label
              htmlFor="submitBtn"
              className="bg-primary px-2 py-2 xxs:px-3 xxs:py-2.5 flex gap-1 items-center text-white cursor-pointer rounded-lg"
            >
              <Image src={tick} alt="cross" className="w-[18px] h-auto" />
              <p>{loading ? "Saving..." : "Save Information"}</p>
              <input type="submit" id="submitBtn" className="hidden" />
            </label>
          </div>
        </div>

        {/* Cattle Identification */}
        <div className="my-10">
          <h1 className="text-[#4A4A4A] font-dmSans text-[20px] xxs:text-[20px] font-[600]">
            Cattle Identification
          </h1>
          <p className="text-[#A4A4A4] text-[12px] xxs:text-[16px] font-[500]">
            Helps identify the animal uniquely
          </p>
          <div className="grid grid-cols-1 gap-3 mt-4 md:grid md:grid-cols-5 sm:grid sm:grid-cols-3 ssm:grid-cols-2">
            <div className="max-w-[256px] w-full">
              <label
                htmlFor="id"
                className="text-[#4A4A4A] font-dmSans text-[16px] font-[500] cursor-pointer"
              >
                Cattle ID <span className="text-[#39823E]">*</span>
              </label>
              <input
                id="id"
                type="text"
                placeholder="Enter Cattle ID"
                className="bg-[#F5F5F5] mt-2 w-full text-[14px] placeholder:text-para rounded-md px-4 py-[14px] border-none"
                required
                name="cattleName"
                value={cattleId}
                disabled={true}
              />
            </div>

            <div className="max-w-[256px] w-full">
              <label
                htmlFor="status"
                className="text-heading font-dmSans text-[16px] font-[500] cursor-pointer"
              >
                Health Status <span className="text-[#39823E]">*</span>
              </label>
              <Select
                id="status"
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

            <div className="max-w-[256px] w-full">
              <label
                htmlFor="type"
                className="text-heading font-dmSans text-[16px] font-[500] cursor-pointer"
              >
                Cattle Type <span className="text-[#39823E]">*</span>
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

            <div className="max-w-[256px] w-full">
              <label
                htmlFor="weight"
                className="text-heading font-dmSans text-[16px] font-[500] cursor-pointer"
              >
                Cattle Weight <span className="text-[#39823E]">*</span>
              </label>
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

            <div className="max-w-[256px] w-full">
              <label
                htmlFor="snf"
                className="text-heading font-dmSans text-[16px] font-[500] cursor-pointer"
              >
                SNF% <span className="text-[#39823E]">*</span>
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

        {/* Breeding Info */}
        <div className="my-8">
          <h1 className="text-[#4A4A4A] font-dmSans text-[20px] xxs:text-[20px] font-[600]">
            Breeding Info
          </h1>
          <p className="text-[#A4A4A4] text-[11px] xxs:text-[16px] font-[500]">
            Related to cattle’s family or insemination
          </p>

          <div className="grid grid-cols-1 mt-4 gap-y-4 md:flex md:gap-8 ssm:grid ssm:grid-cols-2 ssm:gap-8">
            <div className="max-w-[256px] w-full">
              <h3 className="text-heading font-dmSans text-[16px] font-[500] text-nowrap">
                {images.length === 0 ? "Upload" : "Uploaded"} Cattle Image{" "}
                {images.length === 0 ? (
                  <span className="text-[#39823E]">*</span>
                ) : (
                  <span
                    className="cursor-pointer text-primary"
                    title="upload count"
                  >
                    {images.length}
                  </span>
                )}
              </h3>

              {/* Combined layout for images and upload button */}
              <div className="flex gap-3 mt-1.5">
                {/* Image Preview Section */}
                {images.map((image) => (
                  <div key={image.id} className="relative">
                    <div className="w-[50px] h-[50px] rounded-lg overflow-hidden border-2 border-gray-200 bg-gray-50">
                      <img
                        src={image.url}
                        alt="Cattle"
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <button
                      onClick={() => removeImage(image.id)}
                      className="absolute flex items-center justify-center w-6 h-6 text-white transition-colors bg-gray-600 rounded-full -top-2 -right-2 hover:bg-gray-800"
                      type="button"
                    >
                      X
                    </button>
                  </div>
                ))}

                {/* Upload Button - Hidden when 2 images are uploaded */}
                {images.length < 2 && (
                  <label
                    className="bg-background rounded-md flex gap-2 py-[16px] justify-center cursor-pointer flex-1"
                    htmlFor="imageUpload"
                    style={{
                      width:
                        images.length === 0
                          ? "100%"
                          : `calc(100% - ${images.length * 80}px - ${
                              images.length * 12
                            }px)`,
                    }}
                  >
                    <p className="text-sm text-[#A4A4A4]">Cattle Image</p>
                    <input
                      type="file"
                      multiple
                      id="imageUpload"
                      accept="image/*"
                      className="hidden"
                      onChange={fileChangeHandler}
                    />
                    <Image
                      src={imageUpload}
                      alt="upload image"
                      className="w-[18px] h-auto"
                    />
                  </label>
                )}
              </div>
            </div>

            <div className="max-w-[256px] w-full">
              <label
                htmlFor="fatherInsemination"
                className="text-heading font-dmSans text-[16px] font-[500] text-nowrap cursor-pointer"
              >
                Father Insemination <span className="text-[#39823E]">*</span>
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
                Parent <span className="text-[#39823E]">*</span>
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
                Breed <span className="text-[#39823E]">*</span>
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
            <h1 className="text-[#4A4A4A] font-dmSans text-[20px] xxs:text-[20px] font-[600]">
              Dates
            </h1>
            <p className="text-[#A4A4A4] text-[11px] xxs:text-[16px] font-[500]">
              Helps with tracking age and farm history
            </p>

            {/* Birth Details */}
            <div className="flex xxs:flex-row flex-col lg:gap-[54px] gap-4 mt-4">
              <div className="max-w-[256px] w-full">
                <label
                  htmlFor="birthDate"
                  className="text-heading font-dmSans text-[16px] font-[500]"
                >
                  Birth Date <span className="text-[#39823E]">*</span>
                </label>
                <input
                  id="birthDate"
                  type="date"
                  placeholder="Select Date"
                  className="bg-[#F5F5F5] mt-2 w-full cursor-pointer text-[14px] placeholder:text-para rounded-md px-4 py-[14px] border-none"
                  required
                  name="birthDate"
                  value={data.birthDate}
                  max={new Date().toISOString().split("T")[0]}
                  onChange={stringInputChangeHandler}
                />
              </div>
              <div className="max-w-[256px] w-full">
                <label
                  htmlFor="farmEntryDate"
                  className="text-heading font-dmSans text-[16px] font-[500]"
                >
                  Farm Entry Date <span className="text-[#39823E]">*</span>
                </label>
                <input
                  id="farmEntryDate"
                  type="date"
                  placeholder="Select Date"
                  className="bg-[#F5F5F5] mt-2 w-full cursor-pointer text-[14px] placeholder:text-para rounded-md px-4 py-[14px] border-none"
                  required
                  name="farmEntry"
                  value={data.farmEntry}
                  min={data.birthDate}
                  max={new Date().toISOString().split("T")[0]}
                  onChange={stringInputChangeHandler}
                />
              </div>
            </div>
          </div>

          {/* Purchase Details */}
          <div>
            <h1 className="text-heading font-dmSans text-[18px] xxs:text-[20px] font-[600]">
              Purchase Info
            </h1>
            <p className="text-para text-[12px] xxs:text-[16px] font-[500]">
              Financial tracking for this cattle
            </p>
            <div className="flex xxs:flex-row flex-col lg:gap-[72px] gap-4 mt-4">
              <div className="max-w-[256px] w-full">
                <label
                  htmlFor="amount"
                  className="text-heading font-dmSans text-[16px] font-[500] text-nowrap"
                >
                  Purchase Amount <span className="text-[#39823E]">*</span>
                </label>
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
              <div className="max-w-[256px] w-full">
                <label
                  htmlFor="name"
                  className="text-heading font-dmSans text-[16px] font-[500] text-nowrap"
                >
                  Vendor Name <span className="text-[#39823E]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter Name"
                  className="bg-[#F5F5F5] mt-2 w-full cursor-pointer text-[14px] placeholder:text-para rounded-md px-4 py-[14px] border-none"
                  required
                  name="vendorName"
                  value={data.vendorName}
                  maxLength={30}
                  
                  onChange={stringInputChangeHandler}
                />
              </div>
            </div>
          </div>
        </div>
      </form>
      {showConfirmPopup && (
        <PopupModal
          onConfirm={() => router.push("/cattle-management")}
          onClose={() => setShowConfirmPopup(false)}
          data="Inputs"
        />
      )}
    </>
  );
};

export default AddNewCattle;
