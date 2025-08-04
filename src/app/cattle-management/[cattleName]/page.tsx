"use client";

import arrow from "@/assets/cattle-dashboard-arrow.png";
import Image from "next/image";
import { useParams } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";
import { useEffect, useState } from "react";
import RightSide from "./components/RightSide";
import deleteIcon from "@/assets/deleteIcon.png";
import editIcon from "@/assets/editIcon.png";
import { useRouter } from "next/navigation";
import FeedHistory from "./components/FeedHistory";
import ClafHistory from "./components/ClafHistory";
import MilkHistory from "./components/MilkHistory";
import VaccinationHistory from "./components/VaccinationHistory";
import AddClafRecord from "./components/AddNewCalf";
import ConfirmModal from "@/app/common/ConfirmationModal";
import PopupModal from "@/app/common/ConfirmationModal";
import RemoveUnderScore from "@/components/RemoveUnderScore";
import LeftSide from "./components/LeftSide";
import axiosInstance from "@/app/common/axiosInstance";

const AnimalDetailPage = () => {
  const API_URI = process.env.NEXT_PUBLIC_BACKEND_API_URI;
  const [cattleDetails, setCattleDetails] = useState({}) as any;
  const router = useRouter();

  // states for pop overs

  const [showFeedHistory, setShowFeedHistory] = useState(false);
  const [showClafHistory, setShowClafHistory] = useState(false);
  const [showMilkHistory, setShowMilkHistory] = useState(false);
  const [showVaccinationHistory, setShowVaccinationHistory] = useState(false);
  const [showAddCalf, setShowAddCalf] = useState(false);
  const [skeletonLoader, setSkeletonLoader] = useState(true);

  const params = useParams();
  const { cattleName } = params;

  //delete confirmation message

  const [showDeletePopup, setShowDeletePopup] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  // fetching calf information

  const [data, setData] = useState([]);

  const fetchingClafInformation = () => {
    axiosInstance
      .get(`${API_URI}/api/dashboard/animal/get-all-calfs/${cattleName}`)
      .then((res) => setData(res?.data?.allCalfs))
      .catch((err) => console.log(err))
      .finally(() => setSkeletonLoader(false));
  };

  useEffect(() => {
    fetchingClafInformation();
  }, []);

  useEffect(() => {
    setSkeletonLoader(true);
    axiosInstance
      .get(`/api/dashboard/animal/specific-animal/${cattleName}`)
      .then((res) => {
        setCattleDetails(res?.data?.animalDetails);
      })
      .catch((err) => console.log(err))
      .finally(() => setSkeletonLoader(false));
  }, [cattleName, API_URI]);

  const deleteCattleFuntion = () => {
    axiosInstance
      .delete(
        `/api/dashboard/animal/delete-animal/${cattleDetails?.cattleDetails?.id}`,
      )
      .then((res) => {
        router.push("/cattle-management");
        setShowDeletePopup(false);
      })
      .catch((err) => {
        toast.error(err?.response?.data?.message);
        setConfirmDelete(false);
        setShowDeletePopup(false);
      });
  };

  const deleteCattle = () => {
    setShowDeletePopup(true);
  };

  useEffect(() => {
    if (confirmDelete) {
      deleteCattleFuntion();
    }
  }, [confirmDelete]);


  return (
    <>
      <ToastContainer />
      <div className="relative flex-1 py-8 overflow-hidden bg-white rounded-2xl">
        {/* Cattle Information */}
        <div className="flex flex-col items-center justify-between gap-2 mx-4 lg:flex-row ssm:ml-8 ssm:mr-12 cattle-management-head-options">
          <div className="overflow-hidden">
            <h1 className="font-dmSans sm:text-[28px] ssm:text-[26px] xxs:text-[18px] text-[15px] text-[#4A4A4A] font-[600]">
              {`Cattle Information - #${cattleName}`}
            </h1>
            <div className="flex items-center gap-2 overflow-x-auto text-nowrap">
              {/* <p
                className="text-[#A4A4A4] ssm:text-[16px] text-[14px] cursor-pointer hover:text-primary font-[500]"
                onClick={() => router.push("/dashboard")}
              >
                Dashboard
              </p> */}
              {/* <Image src={arrow} alt="arrow" className="w-4 h-auto" /> */}
              <p
                className="text-[#A4A4A4] ssm:text-[16px] text-[13px] cursor-pointer hover:text-primary font-[500]"
                onClick={() => router.push("/cattle-management")}
              >
                Cattle Management
              </p>
              <Image src={arrow} alt="arrow" className="w-4 h-auto" />
              <p className="text-primary ssm:text-[16px] text-[14px] font-[500]">
                {cattleName && cattleName}
              </p>
            </div>
          </div>
          <div className="flex gap-2 ml-auto">
            <div
              className="bg-[#4A4A4A] rounded-lg flex items-center px-2 xxs:px-3 cursor-pointer"
              onClick={deleteCattle}
            >
              <Image
                src={deleteIcon}
                alt="cross"
                className="w-[14px] xxs:w-[18px] h-auto"
              />
            </div>
            <div
              className="bg-primary px-2 xxs:px-3 py-2 xxs:py-2.5 rounded-lg flex gap-1 items-center text-white cursor-pointer"
              onClick={() => router.push(`edit-cattle/${cattleName}`)}
            >
              <Image
                src={editIcon}
                alt="cross"
                className="w-[14px] xxs:w-[18px] h-auto"
              />
              <p className="text-xs xxs:text-sm">Edit Information</p>
            </div>
          </div>
        </div>

        {/*Two parts */}
        <div className="flex flex-col gap-8 mx-3 mt-8 sm:mx-8 xl:flex-row">
            {/* {cattleDetails && ( */}
              <LeftSide
                cattleDetails={cattleDetails}
                onOpenFeed={() => setShowFeedHistory(true)}
                onOpenClafHistory={() => setShowClafHistory(true)}
                onOpenMilkHistory={() => setShowMilkHistory(true)}
                onOpenVaccinationHistory={() => setShowVaccinationHistory(true)}
                loading={skeletonLoader}
              />
          <div className="flex-1 w-full">
            {/* {cattleDetails && ( */}
              <RightSide cattleDetails={cattleDetails?.cattleDetails} loading={skeletonLoader}/>
          </div>
        </div>

        {/* Pop overs */}
        <div>
          {showFeedHistory && (
            <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30 backdrop-blur-sm">
              <div className="bg-white rounded-3xl shadow-xl max-w-4xl w-[90%] sm:w-[80%] md:w-[60%] overflow-hidden">
                <FeedHistory
                  onCloseFeed={() => setShowFeedHistory(false)}
                  cattleName={cattleName}
                />
              </div>
            </div>
          )}

          {showMilkHistory && (
            <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30 backdrop-blur-sm">
              <div className="bg-white rounded-3xl shadow-xl max-w-4xl w-[90%] sm:w-[80%] md:w-[60%] overflow-hidden">
                <MilkHistory
                  onCloseFeed={() => setShowMilkHistory(false)}
                  cattleName={cattleName}
                />
              </div>
            </div>
          )}

          {showVaccinationHistory && (
            <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30 backdrop-blur-sm">
              <div className="bg-white rounded-3xl shadow-xl max-w-4xl w-[90%] sm:w-[80%] md:w-[60%] overflow-hidden">
                <VaccinationHistory
                  onCloseFeed={() => setShowVaccinationHistory(false)}
                  cattleName={cattleName}
                />
              </div>
            </div>
          )}

          {showClafHistory && (
            <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30 backdrop-blur-sm">
              <div className="bg-white rounded-3xl shadow-xl max-w-4xl w-[90%] sm:w-[80%] md:w-[60%] overflow-hidden">
                <ClafHistory
                  onCloseFeed={() => setShowClafHistory(false)}
                  cattleName={cattleName}
                  onOpenClafPopup={() => setShowAddCalf(true)}
                  data={data}
                />
              </div>
            </div>
          )}

          {/* Add new calf popup */}

          {showAddCalf && (
            <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30 backdrop-blur-sm">
              <div className="bg-white rounded-3xl shadow-xl max-w-4xl w-[90%] sm:w-[80%] md:w-[60%] overflow-hidden p-8">
                <AddClafRecord
                  onCloseFeed={() => setShowAddCalf(false)}
                  cattleName={cattleName}
                  fetchCalfInformation={() => fetchingClafInformation()}
                  type = {cattleDetails?.cattleDetails?.type}
                />
              </div>
            </div>
          )}

          {/*  Delete confirmation popup */}

          {showDeletePopup && (
            <PopupModal
              onConfirm={() => setConfirmDelete(true)}
              onClose={() => setShowDeletePopup(false)}
              data="Cattle"
            />
          )}
        </div>
      </div>
    </>
  );
};

export default AnimalDetailPage;