"use client";

import arrow from "@/assets/cattle-dashboard-arrow.png";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import LeftSide from "./components/LeftSide";
import RightSide from "./components/RightSide";
import { useRouter } from "next/navigation";
import addIcon from "@/assets/white-plus.png";
import EditMilkRecord from "../components/EditMilkRecord";
import DefaultAddMilkRecord from "../components/DefaultAddMilkRecord";
import axiosInstance from "@/app/common/axiosInstance";

type RangeType = {
  startDate: Date | undefined;
  endDate: Date | undefined; 
  key: string;
};

const MilkDetailPage = () => {
  const API_URI = process.env.NEXT_PUBLIC_BACKEND_API_URI;
  const [cattleDetails, setCattleDetails] = useState({}) as any;
  const [allRecords,setAllRecords] = useState([])
  const router = useRouter();
  const [showAddRecrod,setShowAddRecord] = useState(false)
  const [showEditMilk, setShowEditMilk] = useState(false);
  const [selectedRange, setSelectedRange] = useState<RangeType[]>([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: 'selection',
    },
  ]);
  const [averageMilkGrade,setAverageMilkGrade]=useState('')
  const [editRecordData,setEditRecordData] = useState({})

  const [skeletonLoading, setSkeletonLoading] = useState(true);

  const params = useParams();
  const { cattleName } = params;

  const fetchingAfterAddingNewMilkRecord = () => {
    axiosInstance
      .get(
        `/api/dashboard/milk/specific-animal-records/${cattleName}`
      )
      .then((res) => {
        setAllRecords(res?.data?.specificAnimalRecords?.allRecords);
      })
      .catch((err) => console.log(err))
      .finally(() => {
        setSkeletonLoading(false);
      });
  }

  const filterRecordsByDate = (selectedRange:any)=> {
    axiosInstance.get(`/api/dashboard/milk/date-specific-milk-records/${cattleName}?fromDate=${selectedRange?.[0]?.startDate}&toDate=${selectedRange?.[0].endDate}`).then(res=>{
      setAllRecords(res?.data?.allRecords)
    }).catch(err=>console.log(err))
    .finally(()=>{
      setSkeletonLoading(false)
    })
  }

  useEffect(() => {
    axiosInstance
      .get(
        `/api/dashboard/milk/specific-animal-records/${cattleName}`
      )
      .then((res) => {
        setCattleDetails(res?.data?.specificAnimalRecords?.animal);
        setAllRecords(res?.data?.specificAnimalRecords?.allRecords);
        setAverageMilkGrade(res?.data?.specificAnimalRecords?.averageMilkGrade)
      })
      .catch((err) => console.log(err))
      .finally(() => {
        setSkeletonLoading(false);
      });

  }, [cattleName, API_URI]);

  useEffect(()=>{
    filterRecordsByDate(selectedRange)
    setSkeletonLoading(true)
  },[selectedRange])
  


  return (
    <>
      <div className="relative flex-1 py-6 overflow-hidden bg-white rounded-2xl">
        {/* Cattle Information */}
        <div className="flex flex-col justify-between gap-2 mx-4 llg:items-end llg:flex-row sm:mx-8">
          <div>
            <h1 className="font-dmSans text-[18px] ssm:text-[24px] sm:text-[28px] text-[#4A4A4A] font-[600]">
              {`Milk Production Record - #${cattleName}`}
            </h1>
            {/* Navigation texts */}
            <div className="overflow-x-auto">
              <div className="flex items-center gap-2 text-nowrap">
                <p
                  className="text-[#A4A4A4] text-sm xxs:text-[16px] cursor-pointer hover:text-primary font-[500]"
                  onClick={() => router.push("/milk-production")}
                >
                  Dashboard
                </p>
                <Image src={arrow} alt="arrow" className="w-4 h-auto" />
                <p
                  className="text-[#A4A4A4] text-sm xxs:text-[16px] cursor-pointer hover:text-primary font-[500]"
                  onClick={() => router.push("/milk-production/milk-production-record")}
                >
                  Milk Production Record
                </p>
                <Image src={arrow} alt="arrow" className="w-4 h-auto" />
                <p className="text-primary text-sm xxs:text-[16px] font-[500]">
                  {cattleName && cattleName}
                </p>
              </div>
            </div>
          </div>
          {/* Add new milk record and delete */}
          <div className="ml-auto">
            <div
              className="bg-primary px-3 py-2 xxs:px-3 xxs:py-2.5 rounded-lg flex gap-1 items-center text-white cursor-pointer"
              onClick={()=>setShowAddRecord(true)}
            >
              <Image src={addIcon} alt="cross" className="w-[14px] xxs:w-[18px] h-auto" />
              <p className="text-[14px] font-medium">Add Milk Record</p>
            </div>
          </div>
        </div>

        {/*Two parts */}
        <div className="flex flex-col gap-8 mx-3 mt-8 sm:mx-8 xl:flex-row">
          {/* {cattleDetails?.cattleName && ( */}
            <LeftSide cattleDetails={cattleDetails} milkGrade={averageMilkGrade} loading={skeletonLoading}/>
          {/* )} */}
          <div className="flex-1 overflow-hidden">
            <RightSide onEditRecord={()=>setShowEditMilk(true)} loading={skeletonLoading} setEditRecordData={setEditRecordData} allRecords={allRecords} fetchingAfterAddingNewMilkRecord={()=>fetchingAfterAddingNewMilkRecord()} selectedRange={selectedRange}
            setSelectedRange={setSelectedRange} />
          </div>
        </div>

        {/* pop over */}

        {showEditMilk && (
          <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30 backdrop-blur-sm">
            <div className="bg-white rounded-3xl shadow-xl max-w-4xl xxl:w-[50%] xl:w-[55%] md:w-[55%] sm:w-[75%] w-[90%]  overflow-hidden sm:p-10 p-6">
             <EditMilkRecord onEditMilk={()=>setShowEditMilk(false)} editRecordData={editRecordData} fetchingAfterAddingNewMilkRecord={()=>fetchingAfterAddingNewMilkRecord()}/>
            </div>
          </div>
        )}

       {showAddRecrod && (
          <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30 backdrop-blur-sm">
            <div className="bg-white rounded-3xl shadow-xl max-w-4xl xxl:w-[50%] xl:w-[55%] md:w-[55%] sm:w-[75%] w-[90%]  overflow-hidden sm:p-10 p-6">
              <DefaultAddMilkRecord onAddMilk={()=>setShowAddRecord(false)} cattleId={typeof cattleName==="string"?cattleName:''} fetchingAfterAddingNewMilkRecord={()=>fetchingAfterAddingNewMilkRecord()}/>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default MilkDetailPage;
