"use client";
import CardSection from "../dashboard/components/CardSection";
import OneCowMilk from "./components/OneCowMilk";
import MilkProductionReport from "./components/MilkProductionReport";
import { useEffect, useState } from "react";
import { add, format, set } from "date-fns";
import HeaderSection from "./components/HeaderSection";
import RecentMilkProductionRecord from "./components/RecentMilkProductionRecord";
import AddMilkRecord from "./components/AddMilkRecord";
import axiosInstance from "../common/axiosInstance";

type RangeType = {
  startDate: Date | undefined;
  endDate: Date | undefined;
  key: string;
};

const DashboardPage = () => {
  const [milkSession, setMilkSession] = useState("Overall");
  const [milkSessionTwo, setMilkSessionTwo] = useState("Overall");
  const [milkTable, setMilkTable] = useState([]);
  const [cardsMilk, setCardsMilk] = useState<any[]>([]);
  const [oneCowMilkData, setOneCowMilkData] = useState<any[]>([]);
  const [hasPickedDate, setHasPickedDate] = useState(false);
  const [showAddMilk, setShowAddMilk] = useState(false);

    const [skeletonCardLoader, setSkeletonCardLoader] = useState(true);
  const [skeletonOneCowLoader, setSkeletonOneCowLoader] = useState(true);
  const [skeletonMilkLoader, setSkeletonMilkLoader] = useState(true);

  
  const [selectedRange, setSelectedRange] = useState<RangeType[]>([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);

  const handleDateRangeChange = (value: RangeType[]) => {
    setSelectedRange(value);
  };

  const formatDate = (date: Date | undefined): string =>
    date ? format(date, "yyyy-MM-dd") : "";

  const fetchMilkDashboardData = async () => {
    try {
      const todayFormatted = formatDate(new Date());

      const fromDate = hasPickedDate
        ? formatDate(selectedRange[0]?.startDate)
        : todayFormatted;
      const toDate = hasPickedDate
        ? formatDate(selectedRange[0]?.endDate)
        : todayFormatted;

      const res = await axiosInstance.get(
        `/api/dashboard/milk/milk-dashboard`,
        {
          params: {
            session: milkSession,
            fromDate,
            toDate,
          },
        }
      );

      const allCards = res.data?.cardsMilk || [];

      // Filter cards for <CardSection /> (excluding Cow A1 & A2)
      const generalCards = allCards.filter(
        (card: any) =>
          card.title !== "Cow A1 Milk" && card.title !== "Cow A2 Milk"
      );

      // Filter cards for <OneCowMilk />
      const oneCowMilkCards = allCards.filter(
        (card: any) =>
          card.title === "Cow A1 Milk" || card.title === "Cow A2 Milk"
      );
      setCardsMilk(generalCards);
      setOneCowMilkData(oneCowMilkCards); // 👈 Create this state next
    } catch (error) {
      console.error("Error fetching milk dashboard data:", error);
    } finally{
      setSkeletonCardLoader(false);
      setSkeletonOneCowLoader(false);
    }
  };

  const fetchMilkProductionData = async () => {
    try {
      const res = await axiosInstance.get(
        `/api/dashboard/milk/get-monthly-production-records?session=${milkSessionTwo}`
      );
      const formatted = (res.data?.data || []).map((item: any) => ({
        Month: item.month,
        CowMilkL: item.cowMilk,
        GoatMilkL: item.goatMilk,
        BuffaloMilkL: item.buffaloMilk,
        TotalMilkL: item.totalMilk,
      }));

      setMilkTable(formatted);
    } catch (error) {
      console.error("Error fetching milk report:", error);
    } finally{
      setSkeletonMilkLoader(false);
    }
  };

  useEffect(() => {
    fetchMilkDashboardData();
  setSkeletonCardLoader(true);
    setSkeletonOneCowLoader(true);
  }, [milkSession, selectedRange]);

  useEffect(() => {
      fetchMilkProductionData();
  }, [milkSessionTwo]);
  return (
    <div className="bg-white px-4 sm:px-6 md:px-8 lg:px-10 xl:px-11 py-6 sm:py-8 md:py-10 lg:py-[38px] rounded-[12px] sm:rounded-[16px] md:rounded-[20px]">
      <HeaderSection
        dateRange={selectedRange}
        setDateRange={handleDateRangeChange}
        selectedSession={milkSession}
        setSelectedSession={setMilkSession}
        hasPickedDate={hasPickedDate}
        setHasPickedDate={setHasPickedDate}
        onAddClick={() => setShowAddMilk(!showAddMilk)}
        
      />
      <CardSection cards={cardsMilk} loading={skeletonCardLoader} count={5}/>

      <div className="flex flex-col justify-between w-full gap-8 mt-6 xl:flex-row">
        <OneCowMilk data={oneCowMilkData} loading={skeletonOneCowLoader} />
        <MilkProductionReport
          table={milkTable}
          session={milkSessionTwo}
          setSession={setMilkSessionTwo}
          loading={skeletonMilkLoader}
        />
      </div>
      <div>
        <RecentMilkProductionRecord
          onAddClick={() => setShowAddMilk(!showAddMilk)}
        />
      </div>
      {showAddMilk && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-xl max-w-4xl xxl:w-[50%] xl:w-[55%] md:w-[55%] sm:w-[75%] w-[90%]  overflow-hidden sm:p-10 p-6">
            <AddMilkRecord
              onAddMilk={() => setShowAddMilk(false)}
              fetchAllMilkRecords={() => fetchMilkDashboardData()}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
