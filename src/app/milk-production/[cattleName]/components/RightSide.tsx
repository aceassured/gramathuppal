// "use client";

// import blackCalander from "@/assets/black-calender.png";
// import editImage from "@/assets/edit-milk.png";
// import Image from "next/image";
// import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
// import { format, parseISO } from "date-fns";
// import threeDots from "@/assets/three-dots.png";
// import editBtn from "@/assets/edit.png";
// import deleteBtn from "@/assets/delete.png";
// import DateRangePickerBox from "./DateRangePicker";
// import Skeleton from "react-loading-skeleton";
// import "react-loading-skeleton/dist/skeleton.css";
// import PopupModal from "@/app/common/ConfirmationModal";

// type RangeType = {
//   startDate: Date | undefined;
//   endDate: Date | undefined;
//   key: string;
// };

// export default function RightSide({
//   onEditRecord,
//   setEditRecordData,
//   allRecords,
//   fetchingAfterAddingNewMilkRecord,
//   selectedRange,
//   setSelectedRange,
//   loading,
// }: {
//   onEditRecord: () => void;
//   setEditRecordData: React.Dispatch<React.SetStateAction<{}>>;
//   allRecords: any[];
//   fetchingAfterAddingNewMilkRecord: () => void;
//   selectedRange: RangeType[];
//   setSelectedRange: Dispatch<SetStateAction<RangeType[]>>;
//   loading: boolean;
// }) {
//   const API_URI = process.env.NEXT_PUBLIC_BACKEND_API_URI;

//   const [isClicked, setIsClicked] = useState("");
//     const dropdownRef = useRef<HTMLDivElement>(null);
//         const [isModalOpen, setIsModalOpen] = useState(false);
//   const [deleteId, setDeleteId] = useState<number | null>(null);

//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (
//         dropdownRef.current &&
//         !dropdownRef.current.contains(event.target as Node)
//       ) {
//         setIsClicked(""); // Close dropdown
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, []);

//   const editButtonHandler = (data: any) => {
//     onEditRecord();
//     setEditRecordData(data);
//     setIsClicked("");
//   };

//   const deleteMilkRecord = (id: number | null) => {
//     fetch(
//       `${API_URI}/api/dashboard/milk/delete-specific-animal-milk-records/${id}`,
//       {
//         method: "DELETE",
//         credentials: "include",
//       }
//     )
//       .then(() => {
//         fetchingAfterAddingNewMilkRecord();
//         setIsClicked("");
//       })
//       .catch((err) => console.log(err))
//       .finally(() => setIsModalOpen(false));
//   };

//   return (
//     <div className="overflow-hidden">
//       <div className="flex flex-col justify-between gap-2 mb-6 llg:items-center llg:flex-row">
//         <div>
//           <h1 className="font-dmSans text-[20px] text-primary font-[600]">
//             Milk Production Record
//           </h1>
//           <p className="text-para font-[500] text-[16px]">
//             Milk Production Info of This Cattle
//           </p>
//         </div>
//         <DateRangePickerBox
//           selectedRange={selectedRange}
//           setSelectedRange={setSelectedRange}
//         />
//       </div>

//       <hr className="border rounded-lg border-para opacity-20" />

//       <div className="mt-6 overflow-x-auto">
//         <div className="min-w-[700px] w-full min-h-[400px]">
//           {/* Head Row */}
//           <div className="font-dmSans text-[16px] font-[600] mr-2 text-primary grid grid-cols-[3fr_3fr_3fr_3fr_3fr_2fr] whitespace-nowrap">
//             <p>Date</p>
//             <p>Morning Milk</p>
//             <p>Afternoon Milk</p>
//             <p>Evening Milk</p>
//             <p>Milk Grade</p>
//             <p></p>
//           </div>

//           <div className="mt-8 min-h-[330px] max-h-[420px] overflow-y-auto scrollbar-enabled">
//             {/* Skeletons */}
//             {loading
//               ? Array.from({ length: 6 }).map((_, idx) => (
//                   <div
//                     key={idx}
//                     className="text-[16px] font-[500] text-heading grid grid-cols-[3fr_3fr_3fr_3fr_3fr_2fr] items-center whitespace-nowrap mb-8"
//                   >
//                     <Skeleton height={20} width={100} /> {/* Date */}
//                     <Skeleton height={20} width={80} /> {/* Morning Milk */}
//                     <Skeleton height={20} width={80} /> {/* Afternoon Milk */}
//                     <Skeleton height={20} width={80} /> {/* Evening Milk */}
//                     <Skeleton height={20} width={90} /> {/* Milk Grade */}
//                     <div className="flex justify-center">
//                       <Skeleton circle width={20} height={20} />
//                     </div>
//                   </div>
//                 ))
//               : allRecords?.length > 0 &&
//                 allRecords.map((eachRecord: any) => (
//                   <div
//                     key={eachRecord?.id}
//                     className="text-[16px] font-[500] text-heading grid grid-cols-[3fr_3fr_3fr_3fr_3fr_2fr] whitespace-nowrap mb-8"
//                   >
//                     <p>{format(parseISO(eachRecord?.date), "MMM dd, yyyy")}</p>
//                     <p>{eachRecord?.morningMilk} L</p>
//                     <p>{eachRecord?.afternoonMilk} L</p>
//                     <p>{eachRecord?.eveningMilk} L</p>
//                     <p>{eachRecord?.milkGrade}</p>
//                     <div className="relative flex items-center justify-center">
//                       <Image
//                         src={threeDots}
//                         alt="options"
//                         className="w-[20px] h-auto cursor-pointer"
//                         onClick={() =>
//                           setIsClicked((prev) =>
//                             prev === eachRecord?.id ? "" : eachRecord?.id
//                           )
//                         }
//                       />
//                       {isClicked === eachRecord?.id &&  (
//                         <div ref={dropdownRef} className="absolute top-[-10px] right-[90px] mt-2 z-10 flex flex-col w-[120px] bg-background rounded-2xl shadow-md">
//                           <button
//                             onClick={() => editButtonHandler(eachRecord)}
//                             className="flex items-center gap-2 px-4 py-3"
//                           >
//                             <Image
//                               src={editBtn}
//                               alt="edit-milk"
//                               className="w-[16px] h-auto"
//                             />
//                             <span className="text-[16px] font-medium text-heading">
//                               Edit
//                             </span>
//                           </button>
//                           <hr className="my-1 border-t border-gray-200" />
//                           <button
//                             className="flex items-center gap-2 px-4 py-3"
//                            onClick={() => {
//                               setIsModalOpen(true);
//                               setDeleteId(eachRecord.id);
//                             }}
//                           >
//                             <Image
//                               src={deleteBtn}
//                               alt="delete-milk"
//                               className="w-[16px] h-auto"
//                             />
//                             <span className="text-[16px] font-medium text-heading">
//                               Delete
//                             </span>
//                           </button>
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 ))}
//                 {isModalOpen && (
//                   <PopupModal
//                     onClose={() => setIsModalOpen(false)}
//                     onConfirm={() => deleteMilkRecord(deleteId)}
//                   />
//                 )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import blackCalander from "@/assets/black-calender.png";
import editImage from "@/assets/edit-milk.png";
import Image from "next/image";
import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
import { format, parseISO } from "date-fns";
import threeDots from "@/assets/three-dots.png";
import editBtn from "@/assets/edit.png";
import deleteBtn from "@/assets/delete.png";
import DateRangePickerBox from "./DateRangePicker";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import PopupModal from "@/app/common/ConfirmationModal";
import { createPortal } from "react-dom";
import axiosInstance from "@/app/common/axiosInstance";

type RangeType = {
  startDate: Date | undefined;
  endDate: Date | undefined;
  key: string;
};

// Custom dropdown component that uses portal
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
        <Image src={editBtn} alt="edit-milk" className="w-[16px] h-auto" />
        <span className="text-[16px] font-medium text-heading">Edit</span>
      </button>
      <hr className="my-1 border-t border-gray-200" />
      <button
        className="flex items-center gap-2 px-4 py-3 hover:bg-gray-50 rounded-b-2xl"
        onClick={onDelete}
      >
        <Image src={deleteBtn} alt="delete-milk" className="w-[16px] h-auto" />
        <span className="text-[16px] font-medium text-heading">Delete</span>
      </button>
    </div>,
    document.body
  );
};

export default function RightSide({
  onEditRecord,
  setEditRecordData,
  allRecords,
  fetchingAfterAddingNewMilkRecord,
  selectedRange,
  setSelectedRange,
  loading,
}: {
  onEditRecord: () => void;
  setEditRecordData: React.Dispatch<React.SetStateAction<{}>>;
  allRecords: any[];
  fetchingAfterAddingNewMilkRecord: () => void;
  selectedRange: RangeType[];
  setSelectedRange: Dispatch<SetStateAction<RangeType[]>>;
  loading: boolean;
}) {
  const API_URI = process.env.NEXT_PUBLIC_BACKEND_API_URI;

  const [isClicked, setIsClicked] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [confirmDelete,setConfirmDelete] = useState(false)
  const [deleteId, setDeleteId] = useState<number | null>(null);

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

  const editButtonHandler = (data: any) => {
    onEditRecord();
    setEditRecordData(data);
    setIsClicked("");
  };

  const deleteMilkRecord = (id: number | null) => {
    axiosInstance.delete(
      `/api/dashboard/milk/delete-specific-animal-milk-records/${id}`
    )
      .then(() => {
        fetchingAfterAddingNewMilkRecord();
        setIsClicked("");
        setConfirmDelete(false)
      })
      .catch((err) => console.log(err))
      .finally(() => setIsModalOpen(false));
  };

  useEffect(()=> {
    if(confirmDelete) {
      deleteMilkRecord(deleteId)
    }
  },[confirmDelete])

  return (
    <div className="overflow-hidden">
      <div className="flex flex-col justify-between gap-2 mb-6 llg:items-center llg:flex-row">
        <div>
          <h1 className="font-dmSans text-[20px] text-primary font-[600]">
            Milk Production Record
          </h1>
          <p className="text-para font-[500] text-[16px]">
            Milk Production Info of This Cattle
          </p>
        </div>
        <div className="flex items-end gap-[16px]">
          <DateRangePickerBox
            selectedRange={selectedRange}
            setSelectedRange={setSelectedRange}
          />
        </div>
      </div>

      <hr className="border rounded-lg border-para opacity-20" />

      <div className="mt-6 overflow-x-auto">
        <div className="min-w-[700px] w-full min-h-[400px]">
          {/* Head Row */}
          <div className="font-dmSans text-[16px] font-[600] mr-2 text-primary grid grid-cols-[3fr_3fr_3fr_3fr_3fr_2fr] whitespace-nowrap">
            <p className="truncate" title="Date">Date</p>
            <p className="truncate" title="Morning Milk">Morning Milk</p>
            <p className="truncate" title="Afternoon Milk">Afternoon Milk</p>
            <p className="truncate" title="Evening Milk">Evening Milk</p>
            <p className="truncate" title="Milk Grade">Milk Grade</p>
            <p></p>
          </div>

          <div className="mt-8 min-h-[330px] max-h-[420px] overflow-y-auto scrollbar-enabled">
            {/* Skeletons */}
            {loading
              ? Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="text-[16px] font-[500] text-heading grid grid-cols-[3fr_3fr_3fr_3fr_3fr_2fr] items-center whitespace-nowrap mb-8"
                  >
                    <Skeleton height={20} width={100} /> {/* Date */}
                    <Skeleton height={20} width={80} /> {/* Morning Milk */}
                    <Skeleton height={20} width={80} /> {/* Afternoon Milk */}
                    <Skeleton height={20} width={80} /> {/* Evening Milk */}
                    <Skeleton height={20} width={90} /> {/* Milk Grade */}
                    <div className="flex justify-center">
                      <Skeleton circle width={20} height={20} />
                    </div>
                  </div>
                ))
              : allRecords?.length > 0 &&
                allRecords.map((eachRecord: any) => (
                  <div
                    key={eachRecord?.id}
                    className="text-[16px] font-[500] text-heading grid grid-cols-[3fr_3fr_3fr_3fr_3fr_2fr] whitespace-nowrap mb-8"
                  >
                    <p className="truncate" title={format(parseISO(eachRecord?.date), "MMM dd, yyyy")}>{format(parseISO(eachRecord?.date), "MMM dd, yyyy")}</p>
                    <p className="truncate" title={eachRecord?.morningMilk}>{eachRecord?.morningMilk} L</p>
                    <p className="truncate" title={eachRecord?.afternoonMilk}>{eachRecord?.afternoonMilk} L</p>
                    <p className="truncate" title={eachRecord?.eveningMilk}>{eachRecord?.eveningMilk} L</p>
                    <p className="truncate" title={eachRecord?.milkGrade}>{eachRecord?.milkGrade}</p>
                    <div className="relative flex items-center justify-center">
                      <div
                        ref={getTriggerRef(eachRecord?.id)}
                        className="cursor-pointer"
                        onClick={() =>
                          setIsClicked((prev) =>
                            prev === eachRecord?.id ? "" : eachRecord?.id
                          )
                        }
                      >
                        <Image
                          src={threeDots}
                          alt="options"
                          className="w-[20px] h-auto"
                        />
                      </div>

                      <DropdownPortal
                        isOpen={isClicked === eachRecord?.id}
                        onClose={() => setIsClicked("")}
                        triggerRef={getTriggerRef(eachRecord?.id)}
                        onEdit={() => editButtonHandler(eachRecord)}
                        onDelete={() => {
                          setIsModalOpen(true);
                          setDeleteId(eachRecord.id);
                          setIsClicked("");
                        }}
                      />
                    </div>
                  </div>
                ))}

            {isModalOpen && (
              <PopupModal
                onClose={() => setIsModalOpen(false)}
                onConfirm={() => setConfirmDelete(true)}
                data="Milk"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
