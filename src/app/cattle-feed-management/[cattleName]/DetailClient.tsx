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
import water from "@/assets/water-average.png";
import more from "@/assets/more.png";
import DateRangePickerBox from "./components/DateRangePickerBox";
import WaterConsumptionPopup from "../WaterConsumptionPopup";
import FeedConsumptionPopup from "../FeedConsumptionPopup";
import SelectIntakePopup from "../SelectIntakePopup";
import { format, isSameDay } from "date-fns";
import { toast } from "react-toastify";
import { is } from "date-fns/locale";
import Link from "next/link";
import PopupModal from "@/app/common/ConfirmationModal";
import { createPortal } from "react-dom";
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
  const [editPopup, setEditPopup] = useState("");
  const [waterData, setWaterData] = useState({
    cattleType: data.specificCattleDetials.animal.type,
    cattleId: data.specificCattleDetials.animal.cattleName,
    session: "",
    consumedLitres: "",
    consumedDate: "",
  });
  const [editId, setEditId] = useState("");
  const [feedData, setFeedData] = useState({
    cattleType: data.specificCattleDetials.animal.type,
    cattleId: data.specificCattleDetials.animal.cattleName,
    session: "",
    feedName: "",
    consumedLitres: "",
    consumedDate: "",
  });
  const [addPopup, setAddPopup] = useState(false);
  const [intakeType, setIntakeType] = useState("");
  const [popupWaterVisible, setPopupWaterVisible] = useState(false);
  const [popupFeedVisible, setPopupFeedVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { specificCattleDetials } = data;
  const { animal, allFeedRecords } = specificCattleDetials;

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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const handleMoreClick = (id: number) => {
    setActiveDropdownId((prev) => (prev === id ? null : id));
  };

  const handleEdit = (feed: any, feedName: string) => {
    console.log("feedName", feed);
    setActiveDropdownId(null);
    const cattleType =
      animal.type.charAt(0).toUpperCase() + animal.type.slice(1).toLowerCase();
    const sessionConverted =
      feed.session.charAt(0).toUpperCase() +
      feed.session.slice(1).toLowerCase();

    feed.feedType === "WATER"
      ? setWaterData(() => {
          return {
            cattleType: cattleType,
            cattleId: feed.cattleName,
            session: sessionConverted,
            consumedLitres: feed.quantity,
            consumedDate: feed.date.split("T")[0],
          };
        })
      : feed.feedType === "FEED" &&
        setFeedData(() => {
          return {
            cattleType: cattleType,
            cattleId: feed.cattleName,
            session: sessionConverted,
            feedName: feed.feedName,
            consumedLitres: feed.quantity,
            consumedDate: feed.date.split("T")[0],
          };
        });
    console.log("Edit:", feed);
    setEditId(feed.id);
    setEditPopup(feedName);
  };

  const handleDelete = async (id: number) => {
    try {
      const response = await axiosInstance.delete(
        `/api/dashboard/feed-management/delete-specific-record/${id}`
      );
      toast.success("Record deleted successfully!");
      console.log("Deleted record ID:", response.data);
      refreshData();
    } catch (error) {
      console.error("Error deleting feed record:", error);
      toast.error("Failed to delete record. Please try again.");
    } finally {
      setIsModalOpen(false); // Close modal after delete attempt
    }
  };

  const handleWaterChange = (updates: Partial<typeof waterData>) => {
    setWaterData((prev) => ({ ...prev, ...updates }));
  };
  const handleFeedChange = (updates: Partial<typeof waterData>) => {
    setFeedData((prev) => ({ ...prev, ...updates }));
  };

  const handleFeedSubmit = async () => {
    const {
      cattleType,
      cattleId,
      session,
      consumedLitres,
      consumedDate,
      feedName,
    } = feedData;
    setIsLoading(true);

    // ✅ Validation
    if (
      !cattleType ||
      !cattleId ||
      !session ||
      !consumedLitres ||
      !consumedDate ||
      !feedName
    ) {
      setIsLoading(false);
      toast.error("Please fill out all fields before submitting.");
      return;
    }

    // ✅ Prepare request body
    const requestBody = {
      type: cattleType.toUpperCase(),
      cattleName: cattleId,
      date: new Date(consumedDate).toISOString(),
      feedType: "FEED",
      feedName: feedData.feedName,
      session: session.toUpperCase(),
      quantity: consumedLitres,
    };

    const API = editId
      ? `/api/dashboard/feed-management/edit-specific-record/${editId}`
      : "/api/dashboard/feed-management/add-new-record";
    const method = editId ? "put" : "post";

    try {
      const response = await axiosInstance[method](
        `${process.env.NEXT_PUBLIC_BACKEND_API_URI}${API}`,
        requestBody
      );

      console.log("✅ Submitted successfully:", response.data);
      toast.success("Feed consumption data Editted successfully!");
      setIsLoading(false);
      setEditPopup("");
      refreshData();
      // ✅ Reset form and close popup
      setFeedData({
        cattleType: "",
        cattleId: "",
        session: "",
        feedName: "",
        consumedLitres: "",
        consumedDate: "",
      });
    } catch (error: any) {
      console.error("❌ Submission failed:", error);
      const errorMessage =
        error.response?.data?.message ||
        "Failed to submit data. Please try again.";
      setIsLoading(false);
      toast.error(errorMessage);
    }
  };

  const handleWaterSubmit = async () => {
    const { cattleType, cattleId, session, consumedLitres, consumedDate } =
      waterData;
    setIsLoading(true);
    // ✅ Validation
    if (
      !cattleType ||
      !cattleId ||
      !session ||
      !consumedLitres ||
      !consumedDate
    ) {
      setIsLoading(false);
      toast.error("Please fill out all fields before submitting.");
      return;
    }

    // ✅ Prepare request body
    const requestBody = {
      type: cattleType.toUpperCase(),
      cattleName: cattleId,
      date: new Date(consumedDate).toISOString(),
      feedType: "WATER",
      feedName: "Green Fodder",
      session: session.toUpperCase(),
      quantity: consumedLitres,
    };
    console.log("edit id while submitting", editId);
    /// issue is editid will empty dont know when setting in state
    const API = editId
      ? `/api/dashboard/feed-management/edit-specific-record/${editId}`
      : "/api/dashboard/feed-management/add-new-record";
    const method = editId ? "put" : "post";
    try {
      const response = await axiosInstance[method](
        `${process.env.NEXT_PUBLIC_BACKEND_API_URI}${API}`,
        requestBody
      );

      console.log("✅ Submitted successfully:", response.data);
      toast.success("Water consumption data Edited successfully!");
      setIsLoading(false);
      setEditPopup("");
      refreshData();
      // ✅ Reset form and close popup
      setWaterData({
        cattleType: "",
        cattleId: "",
        session: "",
        consumedLitres: "",
        consumedDate: "",
      });
    } catch (error: any) {
      console.error("❌ Submission failed:", error);
      const errorMessage =
        error.response?.data?.message ||
        "Failed to submit data. Please try again.";
      setIsLoading(false);
      toast.error(errorMessage);
    }
  };

  const handleNext = () => {
    if (intakeType === "Feed") {
      setAddPopup(false);
      setPopupFeedVisible(true);
    } else {
      setAddPopup(false);
      setPopupWaterVisible(true);
    }
  };

  // const handleFeedClose = () => {
  //   setFeedData({
  //     cattleType: "",
  //     cattleId: "",
  //     session: "",
  //     feedName: "",
  //     consumedLitres: "",
  //     consumedDate: "",
  //   });
  //   setPopupFeedVisible(false);
  //   setAddPopup(false);
  //   setEditPopup("");
  //   setIntakeType("");
  // };

  // const handleWaterClose = () => {
  //   setWaterData({
  //     cattleType: "",
  //     cattleId: "",
  //     session: "",
  //     consumedLitres: "",
  //     consumedDate: "",
  //   });
  //   setPopupWaterVisible(false);
  //   setAddPopup(false);
  //   setEditPopup("");
  //   setIntakeType("");
  // };

  const today = new Date();
  const selectedStartDate = selectedDate[0]?.startDate;
  const isTodaySelected =
    selectedStartDate && isSameDay(selectedStartDate, today);

  const showAllInsteadOfEmptyToday =
    isTodaySelected && filteredRecords?.length === 0;

  const recordsToShow = showAllInsteadOfEmptyToday
    ? allFeedRecords
    : filteredRecords?.length > 0 || !isTodaySelected
    ? filteredRecords
    : allFeedRecords;

  // return method start here

  return (
    <div className="bg-white rounded-[20px] px-4 sm:px-6 md:px-8 lg:px-10 llg:px-[44px] py-6 sm:py-8 md:py-10 lg:py-12 llg:py-[38px] flex flex-col gap-[49px]">
      {/* header section */}
      <div className="flex flex-col w-full gap-4 llg:flex-row llg:items-end llg:justify-between">
        {/* Title + Breadcrumb */}
        <div className="flex flex-col gap-1 sm:gap-2">
          <h2 className="text-[20px] xs:text-[22px] sm:text-[24px] md:text-[26px] xl:text-[28px] font-dmSans font-semibold text-[#4A4A4A]">
            Cattle Feed Management - #{animal.cattleName}
          </h2>
          <p className="mt-1 text-xs xs:text-sm text-[#A4A4A4] flex flex-wrap items-center gap-1">
            <Link
              href={"/cattle-feed-management"}
              className="hover:text-primary"
            >
              Dashboard
            </Link>
            <Image src={arrow} alt="arrow" width={16} height={16} />
            <Link
              href={"/cattle-feed-management"}
              className="hover:text-primary"
            >
              Cattle Feed Management
            </Link>
            <Image src={arrow} alt="arrow" width={16} height={16} />
            <span className="font-medium text-primary">
              #{animal.cattleName}
            </span>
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
              Add Feed Record
            </p>
          </div>
        </div>
      </div>

      {/* feed records section */}
      <div className="flex flex-col  gap-8 xl:flex-row xl:gap-[60px]">
        {/* Feed left section */}
        <div
          className="w-full xs:max-w-full xxs:max-w-full ssm:max-w-full sm:max-w-full xs:flex-col md:flex-row xl:flex-col xl:w-4/12 xl:max-w-[418px]
         mx-auto xl:mx-0 flex gap-[20px]"
        >
          <div className="h-[200px] md:w-1/2 xl:w-full xs:h-[220px] w-full xxs:h-[240px] ssm:h-[250px] sm:h-[260px] md:h-[300px] lg:h-[260px] llg:h-[274px] xl:h-[274px]">
            <ImageSlider images={[animal.image1, animal.image2]} />
          </div>

          <div
            className="grid  grid-cols-2 xs:mt-8 xxs:mt-3 ssm:mt-4 sm:mt-0 gap-x-[15px] gap-y-[15px] xs:gap-x-[18px] xs:gap-y-[18px] ssm:gap-x-[20px] ssm:gap-y-[20px] 
          sm:gap-x-[25px] sm:gap-y-[20px] md:gap-x-[20px] md:gap-y-[20px] lg:gap-x-[16px] lg:gap-y-[16px] llg:gap-x-[16px] llg:gap-y-[16px] xl:gap-x-[30px] xl:gap-y-[20px]"
          >
            <div
              className="flex-1 px-3 xs:px-4 bg-[#F6F6F6] flex flex-col justify-between py-4 xs:py-5 h-[120px] xs:h-[130px] xxs:h-[135px] ssm:h-[140px] sm:h-[146px]
             md:h-[140px] lg:h-[130px] llg:h-[130px] xl:h-[146px] transition rounded-lg"
            >
              <Image src={milk} alt="milk icon" width={24} height={24} />
              <div>
                <p className="text-sm font-semibold xs:text-base font-dmSans">
                  #{animal.cattleName}
                </p>
                <p className="text-xs xs:text-sm font-medium text-[#A4A4A4] font-inter">
                  Cattle ID
                </p>
              </div>
            </div>

            <div
              className="flex-1 px-3 xs:px-4 bg-[#F6F6F6] flex flex-col justify-between py-4 xs:py-5 h-[120px] xs:h-[130px] xxs:h-[135px] ssm:h-[140px] 
            sm:h-[146px] md:h-[140px] lg:h-[130px] llg:h-[130px] xl:h-[146px] transition rounded-lg"
            >
              <Image src={cow} alt="cow icon" width={24} height={24} />
              <div>
                <p className="text-sm font-semibold xs:text-base font-dmSans">
                  {animal.type}
                  {animal.active && (
                    <span className="px-1.5 xs:px-2 py-0.5 xs:py-1 ml-1 xs:ml-2 w-auto xs:w-[27px] h-auto xs:h-[30px] xll:text-xs xl:text-[8px] xxs:text-xs xs:text-[8px] text-white rounded-[3px] xs:rounded-[5px] bg-primary">
                      Active
                    </span>
                  )}
                  {!animal.active && (
                    <span className="px-1.5 xs:px-2 py-0.5 xs:py-1 ml-1 xs:ml-2 w-auto xs:w-[27px] h-auto xs:h-[30px] md:text-[10px] xs:text-xs text-white rounded-[3px] xs:rounded-[5px] bg-orange-300">
                      Injured
                    </span>
                  )}
                </p>
                <p className="text-xs xs:text-sm font-medium text-[#A4A4A4] font-inter">
                  Cattle Type
                </p>
              </div>
            </div>

            <div
              className="flex-1 px-3 xs:px-4 bg-[#F6F6F6] flex flex-col justify-between py-4 xs:py-5 h-[120px] xs:h-[130px] xxs:h-[135px] ssm:h-[140px] 
            sm:h-[146px] md:h-[140px] lg:h-[130px] llg:h-[130px] xl:h-[146px] transition rounded-lg"
            >
              <Image src={feed} alt="feed icon" width={24} height={24} />
              <div>
                <p className="text-sm font-semibold xs:text-base font-dmSans">
                  {Number(specificCattleDetials.avgFeedConsumption).toFixed(0)}
                  kg
                </p>
                <p className="text-xs xs:text-sm font-medium text-[#A4A4A4] font-inter">
                  Avg Feed Consumed
                </p>
              </div>
            </div>

            <div
              className="flex-1 px-3 xs:px-4 bg-[#F6F6F6] flex flex-col justify-between py-4 xs:py-5 h-[120px] xs:h-[130px] xxs:h-[135px] ssm:h-[140px] 
            sm:h-[146px] md:h-[140px] lg:h-[130px] llg:h-[130px] xl:h-[146px] transition rounded-lg"
            >
              <Image src={water} alt="vaccine" width={24} height={24} />
              <div>
                <p className="text-sm font-semibold xs:text-base font-dmSans">
                  {Number(specificCattleDetials.avgWaterConsumption).toFixed(0)}
                  L
                </p>
                <p className="text-xs xs:text-sm font-medium text-[#A4A4A4] font-inter">
                  Avg Water Consumption
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Feed right section */}

        <div className="w-full h-auto xl:w-8/12">
          {/* Heading + Date Filter */}
          <div className="flex flex-col gap-4 llg:flex-row llg:justify-between llg:items-end">
            <div>
              <h2 className="text-[20px] font-dmSans font-semibold text-primary">
                Cattle Feed Record
              </h2>
              <p className="mt-1 text-[16px] font-inter font-medium text-[#A4A4A4] flex flex-wrap items-center gap-1">
                <span>Cattle Feed Info of This Cattle</span>
              </p>
            </div>
            <div className="flex items-end gap-[16px]">
              <DateRangePickerBox
                selectedRange={selectedDate}
                setSelectedRange={setSelectedDate}
              />
            </div>
          </div>
          <hr className="my-6" />
          <div className="max-h-[700px] min-h-[500px] overflow-auto">
            <div className="min-w-[750px]  min-h-[500px]">
              <div className="hidden xs:grid grid-cols-[3fr_3fr_2fr_2fr_3fr_1fr] text-[16px] font-dmSans font-semibold text-primary h-[40px]">
                <p className="truncate" title="Consumed Date">
                  Consumed Date
                </p>
                <p className="truncate" title="Feed Name">
                  Feed Name
                </p>
                <p className="truncate" title="Session">
                  Session
                </p>
                <p className="truncate" title="Feed Unit">
                  Feed Unit
                </p>
                <p className="truncate" title="Consumed Qty">
                  Consumed Qty
                </p>
                <p></p>
              </div>
              <div className="h-full mt-4 space-y-8 max-h-[430px]">
                {recordsToShow.map((feedRecord: any) => (
                  <div
                    key={feedRecord.id}
                    className="grid relative grid-cols-[3fr_3fr_2fr_2fr_3fr_1fr] text-[16px] font-inter font-medium text-[#4A4A4A]"
                  >
                    <p className="truncate" title={formatDate(feedRecord.date)}>
                      {formatDate(feedRecord.date)}
                    </p>
                    <p className="truncate" title={feedRecord.feedName}>
                      {feedRecord.feedName}
                    </p>
                    <p
                      className="truncate"
                      title={
                        feedRecord.session.charAt(0).toUpperCase() +
                        feedRecord.session.slice(1).toLowerCase()
                      }
                    >
                      {feedRecord.session.charAt(0).toUpperCase() +
                        feedRecord.session.slice(1).toLowerCase()}
                    </p>
                    <p className="truncate" title={feedRecord.unit}>
                      {feedRecord.unit}
                    </p>
                    <p
                      className="truncate"
                      title={feedRecord.quantity + feedRecord.unit}
                    >
                      {feedRecord.quantity}
                      {feedRecord.unit}
                    </p>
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
                      onEdit={() => handleEdit(feedRecord, feedRecord.feedType)}
                      onDelete={() => {
                        setIsModalOpen(true);
                        setDeleteId(feedRecord.id);
                        setActiveDropdownId(null);
                      }}
                    />
                    {/* {activeDropdownId === feedRecord.id && (
                      <div
                        ref={dropdownRef}
                        className="absolute top-0 right-20 items-start justify-center flex flex-col bg-[#F6F6F6] rounded-[19px] shadow-md z-10 min-w-[152px] min-h-[100px]"
                      >
                        <div className="w-full px-4 border-b">
                          <button
                            onClick={() =>
                              handleEdit(feedRecord, feedRecord.feedType)
                            }
                            className="flex items-center gap-2 px-4 py-2 text-[16px] w-full"
                          >
                            <Image
                              src={editIcon}
                              alt="edit"
                              width={20}
                              height={20}
                            />
                            Edit
                          </button>
                        </div>
                        <div className="w-full px-4 ">
                          <button
                            onClick={() => {
                              setIsModalOpen(true);
                              setDeleteId(feedRecord.id);
                            }}
                            className="flex items-center gap-2 px-4 py-2 text-[16px] w-full"
                          >
                            <Image
                              src={deleteImage}
                              alt="delete"
                              width={20}
                              height={20}
                            />
                            Delete
                          </button>
                        </div>
                      </div>
                    )} */}
                  </div>
                ))}
                {recordsToShow.length === 0 && (
                  <p className="text-[16px] font-inter text-center mt-6 font-medium text-[#4A4A4A]">
                    No records found
                  </p>
                )}
              </div>
              {editPopup === "WATER" ? (
                <WaterConsumptionPopup
                  data={waterData}
                  onChange={handleWaterChange}
                  onClose={() => setEditPopup("")}
                  // onClose={handleWaterClose}
                  onSubmit={handleWaterSubmit}
                  isEdit={true}
                  loading={isLoading}
                  isDetailPage={true}
                />
              ) : (
                editPopup === "FEED" && (
                  <FeedConsumptionPopup
                    data={feedData}
                    onChange={handleFeedChange}
                    onClose={() => setEditPopup("")}
                    // onClose={handleFeedClose}
                    onSubmit={handleFeedSubmit}
                    isEdit={true}
                    loading={isLoading}
                    isDetailPage={true}
                  />
                )
              )}
              {addPopup && (
                <SelectIntakePopup
                  nextWater={handleNext}
                  onClose={() => setAddPopup(false)}
                  intakeType={intakeType}
                  onChange={setIntakeType}
                />
              )}
              {addPopup && intakeType === "Feed" && (
                <FeedConsumptionPopup
                  data={feedData}
                  onChange={handleFeedChange}
                  onClose={() => setAddPopup(false)}
                  // onClose={handleFeedClose}
                  onSubmit={handleFeedSubmit}
                  isEdit={false}
                  loading={isLoading}
                  isDetailPage={true}
                />
              )}
              {addPopup && intakeType === "Water" && (
                <WaterConsumptionPopup
                  data={waterData}
                  onChange={handleWaterChange}
                  onClose={() => setAddPopup(false)}
                  // onClose={handleWaterClose}
                  onSubmit={handleWaterSubmit}
                  isEdit={false}
                  loading={isLoading}
                  isDetailPage={true}
                />
              )}
              {isModalOpen && deleteId !== null && (
                <PopupModal
                  onClose={() => setIsModalOpen(false)}
                  onConfirm={() => handleDelete(deleteId)}
                  data="Feed"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
