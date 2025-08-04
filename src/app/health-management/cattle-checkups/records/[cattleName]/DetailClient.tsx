"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ApiResponse } from "./page";
import arrow from "@/assets/cattle-dashboard-arrow.png";
import whitePlus from "@/assets/white-plus.png";
import deleteIcon from "@/assets/deleteIcon.png";
import editIcon from "@/assets/edit.png";
import deleteImage from "@/assets/delete.png";
import ImageSlider from "@/app/cattle-feed-management/[cattleName]/components/ImageSLider";
import milk from "@/assets/averageg-milk.png";
import cow from "@/assets/pregencies.png";
import feed from "@/assets/feed-details.png";
import vaccination from "@/assets/last-vaccination.png";
import more from "@/assets/more.png";
import DateRangePickerBox from "@/app/cattle-feed-management/[cattleName]/components/DateRangePickerBox";
import AddDescriptionPopup from "../../components/AddDescriptionPopup";
import { add, isSameDay } from "date-fns";
import { toast } from "react-toastify";
import Link from "next/link";
import PopupModal from "@/app/common/ConfirmationModal";
import { createPortal } from "react-dom";
import AddCattleHealthPopup from "../../components/AddCattleHealthPopup";
import axiosInstance from "@/app/common/axiosInstance";

type RangeType = {
  startDate: Date | undefined;
  endDate: Date | undefined;
  key: string;
};

interface DetailClientProps {
  data: ApiResponse;
  refreshData: () => void;
  selectedDate: RangeType[];
  setSelectedDate: (value: RangeType[]) => void;
  filteredRecords: any[];
}

const DropdownPortal = ({
  isOpen,
  onClose,
  triggerRef,
  onEdit,
  onDelete,
}: {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLDivElement | null>;
  onEdit: () => void;
  onDelete: () => void;
}) => {
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setPosition({
        top: rect.top + window.scrollY - 10,
        left: rect.left + window.scrollX - 130,
      });
    }
  }, [isOpen, triggerRef]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    const handleScroll = () => {
      if (isOpen && triggerRef.current) {
        const rect = triggerRef.current.getBoundingClientRect();
        setPosition({
          top: rect.top + window.scrollY - 10,
          left: rect.left + window.scrollX - 90,
        });
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      window.addEventListener("scroll", handleScroll, true);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
        window.removeEventListener("scroll", handleScroll, true);
      };
    }
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen || typeof window === "undefined") return null;

  return createPortal(
    <div
      ref={dropdownRef}
      className="absolute z-40 flex flex-col w-[120px] bg-background rounded-2xl shadow-md border border-gray-200"
      style={{
        top: `${position.top}px`,
        left: `${position.left}px`,
      }}
    >
      <button
        onClick={onEdit}
        className="flex items-center gap-2 px-4 py-3 hover:bg-gray-50 rounded-t-2xl"
      >
        <Image src={editIcon} alt="edit-milk" className="w-[16px] h-auto" />
        <span className="text-[16px] font-medium text-heading">Edit</span>
      </button>
      <hr className="my-1 border-t border-gray-200" />
      <button
        className="flex items-center gap-2 px-4 py-3 hover:bg-gray-50 rounded-b-2xl"
        onClick={onDelete}
      >
        <Image
          src={deleteImage}
          alt="delete-milk"
          className="w-[16px] h-auto"
        />
        <span className="text-[16px] font-medium text-heading">Delete</span>
      </button>
    </div>,
    document.body
  );
};

export default function DetailClient({
  data,
  refreshData,
  selectedDate,
  setSelectedDate,
  filteredRecords,
}: DetailClientProps) {
  const [activeDropdownId, setActiveDropdownId] = useState<number | null>(null);
  const [editId, setEditId] = useState("");
  const [addPopup, setAddPopup] = useState(false);
  const { checkupDetails } = data;
  const [isLoading, setIsLoading] = useState(false);
  const [isEditLoading, setIsEditLoading] = useState(false);
  const { active, cattleName, image1, image2, type, allChecupRecords } =
    checkupDetails;
  const API_URI = process.env.NEXT_PUBLIC_BACKEND_API_URI;
  const [feedData, setFeedData] = useState({
    cattleType: type,
    date: new Date().toISOString().split("T")[0],
    cattleName: cattleName,
    doctorName: "",
    doctorPhone: "",
    prescription: "",
    description: "",
  });

  console.log("CheckupDetails", checkupDetails);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<{
    [key: string]: React.RefObject<HTMLDivElement | null>;
  }>({});

  // Function to get or create ref for a record
  const getTriggerRef = (recordId: string) => {
    if (!triggerRefs.current[recordId]) {
      triggerRefs.current[recordId] = { current: null };
    }
    return triggerRefs.current[recordId];
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setActiveDropdownId(null); // Close dropdown
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleAddHealthChange = (updates: Partial<typeof feedData>) => {
    setFeedData((prev) => ({ ...prev, ...updates }));
  };
  console.log("filteredRecords", filteredRecords);
  const handleAddHealthSubmit = async () => {
    const {
      cattleType,
      date,
      cattleName,
      doctorName,
      doctorPhone,
      prescription,
      description,
    } = feedData;
    console.log("waterData", feedData);

    setIsLoading(true);

    // ✅ Validation
    if (!cattleType || !date || !cattleName || !prescription || !description) {
      toast.error("Please fill out all fields before submitting.");
      setIsLoading(false);
      return;
    }

    // ✅ Prepare request body
    const requestBody = {
      type: cattleType.toUpperCase(),
      cattleName: cattleName,
      date: new Date(date).toISOString(),
      prescription,
      description,
      doctorName,
      doctorPhone,
    };

    try {
      const response = await axiosInstance.post(
        `/api/dashboard/doctor/checkup/add-new`,
        requestBody
      );

      console.log("✅ Submitted successfully:", response.data);
      toast.success("Checkup added successfully!");
      setIsLoading(false);

      // ✅ Reset form and close popup
      setFeedData({
        cattleType: type,
        prescription: "",
        description: "",
        cattleName: cattleName,
        date: new Date().toISOString().split("T")[0],
        doctorName: "",
        doctorPhone: "",
      });
      setAddPopup(false);
      refreshData();
    } catch (error: any) {
      console.error("❌ Submission failed:", error);
      const errorMessage =
        error.response?.data?.message ||
        "Failed to submit data. Please try again.";
      setIsLoading(false);
      toast.error(errorMessage);
    }
  };
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const handleEdit = (feed: any) => {
    setEditId(feed.id);
    setFeedData(() => {
      return {
        cattleType: type,
        date: new Date(feed.date).toISOString(),
        cattleName: cattleName,
        doctorName: "Raghav",
        doctorPhone: "+91 9876543210",
        prescription: feed.prescription,
        description: feed.description,
      };
    });
    setActiveDropdownId(null);
    console.log("Edit:", feed);
  };

  const handleSubmitEditData = async () => {
    const { date, prescription, description } = feedData;
    // console.log("feedData", feedData);
    setIsEditLoading(true);

    // ✅ Validation
    if (!date || !prescription || !description) {
      toast.error("Please fill out all fields before submitting.");
      setIsEditLoading(false);
      return;
    }

    // ✅ Prepare request body
    const requestBody = {
      date: new Date(date).toISOString(),
      prescription,
      description,
    };

    try {
      const response = await axiosInstance.put(
        `/api/dashboard/doctor/checkup/update-specific-record/${editId}`,
        requestBody
      );

      console.log("✅ Submitted successfully:", response.data);
      toast.success("Checkup updated successfully!");
      setActiveDropdownId(null);
      setEditId("");
      setIsEditLoading(false);

      // ✅ Reset form and close popup
      setFeedData({
        cattleType: "",
        prescription: "",
        description: "",
        cattleName: "",
        date: new Date().toISOString().split("T")[0],
        doctorName: "",
        doctorPhone: "",
      });
      refreshData();
    } catch (error: any) {
      console.error("❌ Submission failed:", error);
      const errorMessage =
        error.response?.data?.message ||
        "Failed to submit data. Please try again.";
      toast.error(errorMessage);
      setIsEditLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const response = await axiosInstance.delete(
        `/api/dashboard/doctor/checkup/delete-specific-record/${id}`
      );
      toast.success("Record deleted successfully!");
      console.log("Deleted record ID:", response.data);
      refreshData();
    } catch (error) {
      toast.error("Failed to delete record. Please try again.");
      console.error("Error deleting feed record:", error);
    } finally {
      setIsModalOpen(false); // Close modal after delete attempt
    }
  };

  const handleEditClose = () => {
    setEditId("");
    setFeedData({
      cattleType: "",
      prescription: "",
      description: "",
      cattleName: "",
      date: new Date().toISOString().split("T")[0],
      doctorName: "",
      doctorPhone: "",
    });
  };

  const handleAddClose = () => {
    setFeedData({
      cattleType: type,
      prescription: "",
      description: "",
      cattleName: cattleName,
      date: new Date().toISOString().split("T")[0],
      doctorName: "",
      doctorPhone: "",
    });
    setAddPopup(false);
  };
  const today = new Date();
  const selectedStartDate = selectedDate[0]?.startDate;
  const isTodaySelected =
    selectedStartDate && isSameDay(selectedStartDate, today);

  const showAllInsteadOfEmptyToday =
    isTodaySelected && filteredRecords?.length === 0;

  const recordsToShow = showAllInsteadOfEmptyToday
    ? allChecupRecords
    : filteredRecords?.length > 0 || !isTodaySelected
    ? filteredRecords
    : allChecupRecords;

  return (
    <div className="bg-white rounded-[20px] px-4 sm:px-6 md:px-8 lg:px-10 llg:px-[44px] py-6 sm:py-8 md:py-10 lg:py-12 llg:py-[38px] flex flex-col gap-[49px]">
      {/* header section */}
      <div className="flex flex-col w-full gap-4 llg:flex-row llg:items-end llg:justify-between">
        {/* Title + Breadcrumb */}
        <div className="flex flex-col gap-1 sm:gap-2">
          <h2 className="text-[20px] xs:text-[22px] sm:text-[24px] md:text-[26px] xl:text-[28px] font-dmSans font-semibold text-[#4A4A4A]">
            Checkup & Minor Health Records - #{cattleName}
          </h2>
          <p className="mt-1 text-xs xs:text-sm text-[#A4A4A4] flex flex-wrap items-center gap-1">
            <Link
              href="/health-management/cattle-checkups"
              className="hover:text-primary"
            >
              Dashboard
            </Link>
            <Image src={arrow} alt="arrow" width={16} height={16} />
            <Link
              href="/health-management/cattle-checkups/records"
              className="hover:text-primary"
            >
              Cattle Health Checkups
            </Link>
            <Image src={arrow} alt="arrow" width={16} height={16} />
            <span className="font-medium text-primary">#{cattleName}</span>
          </p>
        </div>

        {/* Right Action Buttons */}
        <div className="flex flex-col w-full gap-3 xxs:flex-row xxs:w-auto">
          {/* Add Record */}
          <div
            className="bg-primary cursor-pointer flex items-center justify-center gap-2 h-[44px] sm:h-[47px] rounded-lg px-3.5 py-2.5 w-full xxs:w-auto"
            onClick={() => setAddPopup(!addPopup)}
          >
            <Image src={whitePlus} alt="add" width={20} className="h-auto" />
            <p className="text-sm text-white font-[500] whitespace-nowrap">
              Add Medical Record
            </p>
          </div>
        </div>
      </div>

      {/* feed records section */}
      <div className="flex flex-col  gap-8 xl:flex-row xl:gap-[60px]">
        {/* Feed left section */}
        <div className="w-full xs:max-w-full xxs:max-w-full ssm:max-w-full sm:max-w-full xs:flex-col md:flex-row xl:flex-col xl:w-4/12 xl:max-w-[418px]
         mx-auto xl:mx-0 flex gap-[20px]">
          {/* image section */}
          <div className="h-[200px] md:w-1/2 xl:w-full xs:h-[220px] w-full xxs:h-[240px] ssm:h-[250px] sm:h-[260px] md:h-[300px] lg:h-[260px] llg:h-[274px] xl:h-[274px]">
            <ImageSlider images={[image1, image2]} />
          </div>

          {/* card section */}
         <div className="grid  grid-cols-2 xs:mt-8 xxs:mt-3 ssm:mt-4 sm:mt-0 gap-x-[15px] gap-y-[15px] xs:gap-x-[18px] xs:gap-y-[18px] ssm:gap-x-[20px] ssm:gap-y-[20px] 
          sm:gap-x-[25px] sm:gap-y-[20px] md:gap-x-[20px] md:gap-y-[20px] lg:gap-x-[16px] lg:gap-y-[16px] llg:gap-x-[16px] llg:gap-y-[16px] xl:gap-x-[30px] xl:gap-y-[20px]">
            {/* Card 1 */}
            <div className="flex-1 px-3 xs:px-4 bg-[#F6F6F6] flex flex-col justify-between py-4 xs:py-5 h-[120px] xs:h-[130px] xxs:h-[135px] ssm:h-[140px] sm:h-[146px]
             md:h-[140px] lg:h-[130px] llg:h-[130px] xl:h-[146px] transition rounded-lg">
              <Image src={milk} alt="milk icon" width={24} height={24} />
              <div>
                <p className="font-semibold xxs:text-base xs:text-xs font-dmSans">
                  #{cattleName}
                </p>
                <p className="xxs:text-sm xs:text-xs font-medium text-[#A4A4A4] font-inter">
                  Cattle ID
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="flex-1 px-3 xs:px-4 bg-[#F6F6F6] flex flex-col justify-between py-4 xs:py-5 h-[120px] xs:h-[130px] xxs:h-[135px] ssm:h-[140px] 
            sm:h-[146px] md:h-[140px] lg:h-[130px] llg:h-[130px] xl:h-[146px] transition rounded-lg">
              <Image src={cow} alt="cow icon" width={24} height={24} />
              <div>
                <p className="font-semibold xxs:text-base xs:text-xs font-dmSans">
                  {type}
                  {active && (
                    <span className="px-2 py-1 ml-1 w-[27px] h-[30px] xll:text-xs xl:text-[8px] xxs:text-xs xs:text-[8px] text-white rounded-[5px] bg-primary">
                      Active
                    </span>
                  )}
                </p>
                <p className="xxs:text-sm xs:text-xs font-medium text-[#A4A4A4] font-inter">
                  Cattle Type
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="flex-1 px-3 xs:px-4 bg-[#F6F6F6] flex flex-col justify-between py-4 xs:py-5 h-[120px] xs:h-[130px] xxs:h-[135px] ssm:h-[140px] 
            sm:h-[146px] md:h-[140px] lg:h-[130px] llg:h-[130px] xl:h-[146px] transition rounded-lg">
              <Image src={feed} alt="feed icon" width={24} height={24} />
              <div>
                <p className="font-semibold xxs:text-base xs:text-xs font-dmSans">
                  {formatDate(checkupDetails.lastCheckupDate)}
                </p>
                <p className="xxs:text-sm xs:text-xs font-medium text-[#A4A4A4] font-inter">
                  Last Checkup Date
                </p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="flex-1 px-3 xs:px-4 bg-[#F6F6F6] flex flex-col justify-between py-4 xs:py-5 h-[120px] xs:h-[130px] xxs:h-[135px] ssm:h-[140px] 
            sm:h-[146px] md:h-[140px] lg:h-[130px] llg:h-[130px] xl:h-[146px] transition rounded-lg">
              <Image src={vaccination} alt="vaccine" width={24} height={24} />
              <div>
                <p className="font-semibold xxs:text-base xs:text-xs font-dmSans">
                  {Number(checkupDetails.checkupCount).toFixed(0)}
                </p>
                <p className="xxs:text-sm xs:text-xs font-medium text-[#A4A4A4] font-inter">
                  Total Checkups Done
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Feed right section */}
        <div className="w-full h-auto xl:w-8/12">
          {/* Heading + Date Filter */}
          <div className="flex flex-col gap-4 llg:flex-row llg:justify-between llg:items-end">
            <div className="xl:w-3/5">
              <h2 className="text-[18px] sm:text-[20px] font-dmSans font-semibold text-primary">
                Cattle Health Checkups
              </h2>
              <p className="mt-1 text-[14px] sm:text-[16px] font-inter font-medium text-[#A4A4A4] flex flex-wrap items-center gap-1">
                Monitor routine health checks and treat small issues
                proactively.
              </p>
            </div>
            <div className="flex items-end">
              <DateRangePickerBox
                selectedRange={selectedDate}
                setSelectedRange={setSelectedDate}
              />
            </div>
          </div>

          <hr className="my-6" />

          {/* Checkup Records */}
          <div className="h-full overflow-auto">
            <div className="min-w-[750px] max-h-[600px]">
              <div className="hidden xs:grid grid-cols-[2fr_3fr_5fr_1fr] text-[16px] font-dmSans font-semibold text-primary h-[40px]">
                <p className="truncate" title="Check-up Date">Check-up Date</p>
                <p className="truncate" title="Prescription">Prescription</p>
                <p className="truncate" title="Description">Description</p>
                <p></p>
              </div>

              <div className="mt-4 space-y-8">
                {recordsToShow.map((feedRecord: any) => (
                  <div
                    key={feedRecord.id}
                    className="relative grid grid-cols-1 xs:grid-cols-[2fr_3fr_5fr_1fr] gap-2 text-[14px] md:text-[16px] font-inter font-medium text-[#4A4A4A]"
                  >
                    <p className="truncate" title={formatDate(feedRecord.date)}>{formatDate(feedRecord.date)}</p>
                    <p className="truncate" title={feedRecord.prescription}>{feedRecord.prescription}</p>
                    <p className="truncate" title={feedRecord.description}>{feedRecord.description}</p>
                    {/* <p
                      className="cursor-pointer"
                      onClick={() => handleMoreClick(feedRecord.id)}
                    >
                      <Image
                        src={more}
                        alt="more icon"
                        width={20}
                        height={20}
                      />
                     
                    </p> */}
                    <div
                      ref={getTriggerRef(feedRecord?.id)}
                      className="cursor-pointer"
                      onClick={() =>
                        setActiveDropdownId((prev) =>
                          prev === feedRecord?.id ? "" : feedRecord?.id
                        )
                      }
                    >
                      <Image
                        src={more}
                        alt="options"
                        className="w-[20px] h-auto"
                      />
                    </div>
                    <DropdownPortal
                      isOpen={activeDropdownId === feedRecord?.id}
                      onClose={() => setActiveDropdownId(null)}
                      triggerRef={getTriggerRef(feedRecord?.id)}
                      onEdit={() => handleEdit(feedRecord)}
                      onDelete={() => {
                        setIsModalOpen(true);
                        setDeleteId(feedRecord.id);
                        setActiveDropdownId(null);
                      }}
                    />
                  </div>
                ))}
                {recordsToShow.length === 0 && (
                  <p className="text-[16px] font-inter text-center mt-6 font-medium text-[#4A4A4A]">
                    No records found
                  </p>
                )}
              </div>
              {addPopup && (
                <AddCattleHealthPopup
                  onClose={handleAddClose}
                  data={feedData}
                  onChange={handleAddHealthChange}
                  onSubmit={handleAddHealthSubmit}
                  loading={isLoading}
                  detailPage={true}
                />
              )}
              {editId && (
                <AddDescriptionPopup
                  onClose={handleEditClose}
                  data={feedData}
                  onChange={handleAddHealthChange}
                  onSubmit={handleSubmitEditData}
                  isEdit={true}
                  loading={isEditLoading}
                />
              )}
              {isModalOpen && deleteId !== null && (
                <PopupModal
                  onClose={() => setIsModalOpen(false)}
                  onConfirm={() => handleDelete(deleteId)}
                  data = "Checkup"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
