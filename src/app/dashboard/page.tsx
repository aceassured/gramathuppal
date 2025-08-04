// "use client";
// import { useEffect, useState } from "react";
// import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
// import nextarrow from "../../assets/cattle-dashboard-arrow.png";
// import buttonright from "../../assets/row-data-arrow.png";
// import calander from "../../assets/calendar.png";
// import increase from "../../assets/increase.png";
// import decrese from "../../assets/decrese.png";
// import Image from "next/image";

// const data = [
//   { name: "Cow", value: 110 },
//   { name: "Buffalo", value: 200 },
//   { name: "Goat", value: 60 },
// ];

// const COLORS = ["#0E7038", "#3B3B3B", "#99F263"];

// const Dashboard = () => {
//   const [progress, setProgress] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setProgress((prev) => {
//         if (prev >= 100) return 0;
//         return prev + 1;
//       });
//     }, 100);

//     return () => clearInterval(interval);
//   }, []);

//   const [selectedDays, setSelectedDays] = useState("7");

//   const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
//     setSelectedDays(e.target.value);
//   };

//   const cards = [
//     {
//       number: "240 L",
//       title: "Total Milk",
//       des: "Total milk collected across animals",
//       percentage: "18.3%",
//       icon: increase,
//       color: "#0E7038",
//     },
//     {
//       number: 110,
//       title: "Total Cattle",
//       des: "Quantity of milk classified as A1",
//       percentage: "11.0%",
//       icon: increase,
//       color: "#0E7038",

//     },
//     {
//       number: 12,
//       title: "Total Illness Cases",
//       des: "Quantity of milk classified as A2",
//       percentage: "0.3%",
//       icon: decrese,
//       color: "#D64545",
//     },
//     {
//       number: 90,
//       title: "Newly Added Cattle",
//       des: "The total buffalo milk production",
//       percentage: "9.3%",
//       icon: increase,
//       color: "#0E7038",

//     },
//     {
//       number: "10L",
//       title: "A2 Milk Production",
//       des: "The total karampasu milk production",
//       percentage: "1.4%",
//       icon: decrese,
//        color: "#D64545",
//     },
//   ];

//   const tablelist = [
//     {
//       id: "#Komatha-00045",
//       typeo: "Cow",
//       Date: "May 17, 2025",
//       Prescription: "Calcium Supplement for Health",
//       img: nextarrow,
//     },
//     {
//       id: "#Komatha-00045",
//       typeo: "Cow",
//       Date: "May 17, 2025",
//       Prescription: "Calcium Supplement for Health",
//       img: nextarrow,
//     },
//     {
//       id: "#Komatha-00045",
//       typeo: "Cow",
//       Date: "May 17, 2025",
//       Prescription: "Calcium Supplement for Health",
//       img: nextarrow,
//     },
//     {
//       id: "#Komatha-00045",
//       typeo: "Cow",
//       Date: "May 17, 2025",
//       Prescription: "Calcium Supplement for Health",
//       img: nextarrow,
//     },
//     {
//       id: "#Komatha-00045",
//       typeo: "Cow",
//       Date: "May 17, 2025",
//       Prescription: "Calcium Supplement for Health",
//       img: nextarrow,
//     },
//   ];

//   const table = [
//     {
//       Month: "January",
//       CowMilkL: "40 L",
//       GoatMilkL: "40 L",
//       BuffaloMilkL: "124L",
//       TotalMilkL: "244L",
//     },
//     {
//       Month: "January",
//       CowMilkL: "40 L",
//       GoatMilkL: "40 L",
//       BuffaloMilkL: "124L",
//       TotalMilkL: "244L",
//     },
//     {
//       Month: "January",
//       CowMilkL: "40 L",
//       GoatMilkL: "40 L",
//       BuffaloMilkL: "124L",
//       TotalMilkL: "244L",
//     },
//     {
//       Month: "January",
//       CowMilkL: "40 L",
//       GoatMilkL: "40 L",
//       BuffaloMilkL: "124L",
//       TotalMilkL: "244L",
//     },
//   ];

//   return (
//     <div className=" bg-[#FFFFFF] px-11 py-[38px] rounded-[20px]">
//       <div className="flex justify-between">
//         <div className="flex flex-col gap-2">
//           <h1 className="text-[#4A4A4A] text-[28px] font-semibold font-dmsans">
//             Dashboard
//           </h1>
//           <p className="text-[#39823E] text-base font-medium font-inter">
//             Dashboard
//           </p>
//         </div>
//         <div className="flex items-end gap-4">
//           <ul className="flex items-center justify-center">
//             <li className="bg-[#39823E] w-[72px] h-[47px] flex justify-center items-center rounded-l-lg text-white cursor-pointer text-xs font-medium font-inter">
//               Week
//             </li>
//             <li className="w-[72px] h-[47px] flex justify-center items-center cursor-pointer bg-[#F5F5F5] text-[#A4A4A4] text-xs font-medium font-inter">
//               Month
//             </li>
//             <li className="w-[72px] h-[47px] flex justify-center items-center cursor-pointer bg-[#F5F5F5] text-[#A4A4A4] text-xs font-medium font-inter">
//               Quarter
//             </li>
//             <li className="w-[72px] h-[47px] flex justify-center items-center rounded-r-lg cursor-pointer bg-[#F5F5F5] text-[#A4A4A4] text-xs font-medium font-inter">
//               Year
//             </li>
//           </ul>
//           <div className="bg-[#4A4A4A] w-[135px] h-[47px] rounded-lg flex justify-between items-center text-white cursor-pointer text-sm font-medium font-inter p-4">
//             <Image src={calander} className="w-5 h-5" alt="" />
//             <span>Date Range</span>
//           </div>
//         </div>
//       </div>

//       <div className="flex flex-wrap w-full gap-[34px] mt-5 ">
//         {cards.map((item, index) => (
//           <div
//             key={index}
//             className="w-[270px]  h-60 bg-[#F7FAF7] rounded-[12px] px-[30px] py-[34px] flex flex-col justify-end"
//           >
//             <div className="flex items-center gap-2">

//             <h1 className="text-[46px] font-medium text-[#4A4A4A] font-inter ">
//               {item.number}{" "}
//             </h1>
//             <span className="flex items-center text-[16px] font-normal ">
//                 <Image src={item.icon} className="w-5 h-5" alt="" />
//                 <p style={{ color: item.color }}>{item.percentage}</p>
//               </span>
//             </div>
//             <span className="block mt-2 text-xl font-semibold text-green-600 font-dmsans">
//               {item.title}
//             </span>
//             <span className="text-[12px] font-normal text-gray-400 font-inter">
//               {item.des}
//             </span>
//           </div>
//         ))}
//       </div>

//       <div className="flex items-center justify-between gap-6 mt-6 chart">
//         <div className="w-[882px] rounded-[12px] bg-[#F7FAF7] h-[485px] p-6">
//           <div className="flex justify-between px-2 text-buttons">
//             <div>
//               <h1 className="text-[#39823E] font-family-dmsans text-xl font-semibold">
//                 Recent Health Check-up
//               </h1>
//               <span className="text-[#A4A4A4] font-family-inter font-medium text-xs">
//                 Compare milk yield by species at a glance.
//               </span>
//             </div>
//             <div>
//               <button className="bg-[#39823E] w-[167px] h-[37px] rounded-md text-white flex justify-between items-center p-3 cursor-pointer">
//                 <span className="text-xs font-medium font-family-inter">
//                   See All Check Ups
//                 </span>
//                 <Image src={buttonright} className="w-5 h-5" alt="" />
//               </button>
//             </div>
//           </div>

//           <div className="mt-3 list h-96">
//             <ul className="h-full overflow-y-auto customScrollBar">
//               {tablelist.map((item, index) => (
//                 <li
//                   key={index}
//                   className="flex justify-between items-center border-b border-[#E4E4E7] h-[95px]"
//                 >
//                   <div className="flex flex-col">
//                     <span className="font-medium font-family-dmsans text-[#18181B] text-sm">
//                       {item.id}
//                     </span>
//                     <span className="text-sm font-family-inter font-medium text-[#71717A]">
//                       {item.typeo}
//                     </span>
//                   </div>

//                   <div className="flex flex-col ">
//                     <span className="font-medium font-family-dmsans text-[#18181B] text-sm">
//                       Date
//                     </span>

//                     <span className="text-sm font-family-inter font-medium text-[#71717A]">
//                       {item.Date}
//                     </span>
//                   </div>
//                   <div className="flex flex-col">
//                     <span className="font-medium font-family-dmsans text-[#18181B] text-sm">
//                       Prescription
//                     </span>
//                     <span className="text-sm font-family-inter font-medium text-[#71717A]">
//                       {item.Prescription}
//                     </span>
//                   </div>
//                   <div className="flex items-center justify-center w-6 h-6 border border-gray-400 rounded-md">
//                     <Image src={item.img} alt="next" className="w-4 h-4 ml-2" />
//                   </div>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>

//         <div className="w-[577px] bg-[#F7FAF7] h-[485px] p-8 rounded-[12px]">
//           <div className="flex items-center justify-between mb-4">
//             <div>
//               <h1 className="text-[#39823E] font-family-dmsans text-xl font-semibold">
//                 Recent Health Check-up
//               </h1>
//               <span className="text-[#A4A4A4] font-family-inter font-medium text-xs">
//                 Compare milk yield by species at a glance.
//               </span>
//             </div>
//             <div className="cursor-pointer">
//               <select
//                 name="days"
//                 id="day-select"
//                 value={selectedDays}
//                 onChange={handleChange}
//                 className="px-4 py-1 text-sm rounded cursor-pointer"
//               >
//                 <option value="7">Last 7 Days</option>
//                 <option value="15">Last 15 Days</option>
//                 <option value="30">Last 30 Days</option>
//                 <option value="60">Last 60 Days</option>
//               </select>
//             </div>
//           </div>

//           <div className="flex items-center mt-5">
//             <div className="w-30% pl-4">
//               <div className="space-y-3">
//                 {data.map((entry, index) => (
//                   <div key={entry.name} className="flex items-center space-x-2">
//                     <div
//                       className="w-3 h-3 rounded-sm"
//                       style={{ backgroundColor: COLORS[index] }}
//                     ></div>
//                     <span className="text-sm text-[#A4A4A4] font-family-inter font-medium">
//                       {entry.name} - {entry.value} L
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//             <ResponsiveContainer width="70%" height={280}>
//               <PieChart>
//                 <Pie
//                   data={data}
//                   innerRadius={60}
//                   outerRadius={110}
//                   dataKey="value"
//                   cx="60%"
//                   cy="50%"
//                 >
//                   {data.map((entry, index) => (
//                     <Cell key={`cell-${index}`} fill={COLORS[index]} />
//                   ))}
//                 </Pie>
//               </PieChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       </div>

//       <div className="flex justify-between gap-5 mt-6 table-details">
//         <div className="w-5/12 h-[465px] rounded-[12px] bg-[#F7FAF7] p-6">
//           <div className="flex items-center justify-between mb-4">
//             <div>
//               <h1 className="text-xl font-semibold text-green-800 font-family-dmsans">
//                 Feed Stock
//               </h1>
//               <span className="text-[#A4A4A4] font-family-inter font-medium text-xs">
//                 Compare milk yield by species at a glance.
//               </span>
//             </div>
//             <div>
//               <select
//                 name="days"
//                 id="day-select"
//                 value={selectedDays}
//                 onChange={handleChange}
//                 className="px-4 py-1 text-sm rounded cursor-pointer"
//               >
//                 <option value="7">Last 7 Days</option>
//                 <option value="15">Last 15 Days</option>
//                 <option value="30">Last 30 Days</option>
//                 <option value="60">Last 60 Days</option>
//               </select>
//             </div>
//           </div>

//           <div className="mt-4 space-y-4">
//             <div className="flex items-center justify-between">
//               <span className="text-sm font-medium font-family-dmsans">
//                 Green Fodder
//               </span>
//               <span className="text-sm font-medium font-family-dmsans">
//                 1,43,382 kg
//               </span>
//             </div>
//             <div className="w-full bg-[#F4F4F5] rounded-full h-[5px]">
//               <div
//                 className="bg-[#39823E] h-[5px] rounded-full transition-all duration-300 ease-out"
//                 style={{ width: `${progress}%` }}
//               ></div>
//             </div>

//             <div className="flex items-center justify-between">
//               <span className="text-sm font-medium font-family-dmsans">
//                 Green Fodder
//               </span>
//               <span className="text-sm font-medium font-family-dmsans">
//                 1,43,382 kg
//               </span>
//             </div>
//             <div className="w-full bg-[#F4F4F5] rounded-full h-[5px]">
//               <div
//                 className="bg-[#39823E] h-[5px] rounded-full transition-all duration-300 ease-out"
//                 style={{ width: `${progress}%` }}
//               ></div>
//             </div>

//             <div className="flex items-center justify-between">
//               <span className="text-sm font-medium font-family-dmsans">
//                 Green Fodder
//               </span>
//               <span className="text-sm font-medium font-family-dmsans">
//                 1,43,382 kg
//               </span>
//             </div>
//             <div className="w-full bg-[#F4F4F5] rounded-full h-[5px]">
//               <div
//                 className="bg-[#39823E] h-[5px] rounded-full transition-all duration-300 ease-out"
//                 style={{ width: `${progress}%` }}
//               ></div>
//             </div>

//             <div className="flex items-center justify-between">
//               <span className="text-sm font-medium font-family-dmsans">
//                 Green Fodder
//               </span>
//               <span className="text-sm font-medium font-family-dmsans">
//                 1,43,382 kg
//               </span>
//             </div>
//             <div className="w-full bg-[#F4F4F5] rounded-full h-[5px]">
//               <div
//                 className="bg-[#39823E] h-[5px] rounded-full transition-all duration-300 ease-out"
//                 style={{ width: `${progress}%` }}
//               ></div>
//             </div>

//             <div className="flex items-center justify-between">
//               <span className="text-sm font-medium font-family-dmsans">
//                 Green Fodder
//               </span>
//               <span className="text-sm font-medium font-family-dmsans">
//                 1,43,382 kg
//               </span>
//             </div>
//             <div className="w-full bg-[#F4F4F5] rounded-full h-[5px]">
//               <div
//                 className="bg-[#39823E] h-[5px] rounded-full transition-all duration-300 ease-out"
//                 style={{ width: `${progress}%` }}
//               ></div>
//             </div>

//             {/* <p className="text-sm text-gray-600">
//  Progress: {Math.round(progress)}%
//  </p> */}
//           </div>
//         </div>

//         <div className="w-7/12 h-[465px] rounded-[12px] bg-[#F7FAF7] p-6">
//           <div className="flex items-center justify-between mb-4">
//             <div>
//               <h1 className="text-xl font-semibold text-green-800 font-family-dmsans">
//                 Milk Production Report
//               </h1>
//               <span className="text-[#A4A4A4] font-family-inter font-medium text-xs">
//                 Complete log of cow, goat, and buffalo milk yield.
//               </span>
//             </div>
//             <div>
//               <ul className="flex ">
//                 <li className="w-20 h-[37px] bg-green-700 text-xs font-family-inter font-medium flex justify-center items-center rounded-l-lg text-white cursor-pointer">
//                   Overall
//                 </li>
//                 <li className="w-20 h-[37px] text-[#A4A4A4] text-xs font-family-inter font-medium flex justify-center items-center rounded-l-lg bg-[#FFFFFF] cursor-pointer">
//                   Morning
//                 </li>
//                 <li className="w-20 h-[37px] text-[#A4A4A4] text-xs font-family-inter font-medium flex justify-center items-center rounded-l-lg bg-[#FFFFFF] cursor-pointer">
//                   Afternoon
//                 </li>
//                 <li className="w-20 h-[37px] text-[#A4A4A4] text-xs font-family-inter font-medium flex justify-center items-center rounded-l-lg bg-[#FFFFFF] cursor-pointer">
//                   Evening
//                 </li>
//               </ul>
//             </div>
//           </div>

//           <div className="overflow-y-auto customScrollBar h-[360px] mt-2">
//             <table className="min-w-full text-sm text-left text-gray-700 border-separate border-spacing-y-8">
//               <thead className="font-medium text-green-700">
//                 <tr>
//                   <th className="px-4 py-2 text-sm font-medium font-family-dmsans">
//                     Month
//                   </th>
//                   <th className="px-4 py-2 text-sm font-medium font-family-dmsans">
//                     Cow Milk L
//                   </th>
//                   <th className="px-4 py-2 text-sm font-medium font-family-dmsans">
//                     Goat Milk L
//                   </th>
//                   <th className="px-4 py-2 text-sm font-medium font-family-dmsans">
//                     Buffalo Milk L
//                   </th>
//                   <th className="px-4 py-2 text-sm font-medium font-family-dmsans">
//                     Total Milk L
//                   </th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {table.map((item, index) => (
//                   <tr
//                     key={index}
//                     className="border-b border-gray-300 shadow-sm"
//                   >
//                     <td className="py-2 px-4 text-sm font-family-dmsans font-medium text-[#52525B]">
//                       {item.Month}
//                     </td>
//                     <td className="py-2 px-4 text-sm font-family-dmsans font-medium text-[#52525B]">
//                       {item.CowMilkL}
//                     </td>
//                     <td className="py-2 px-4 text-sm font-family-dmsans font-medium text-[#52525B]">
//                       {item.GoatMilkL}
//                     </td>
//                     <td className="py-2 px-4 text-sm font-family-dmsans font-medium text-[#52525B]">
//                       {item.BuffaloMilkL}
//                     </td>
//                     <td className="py-2 px-4 text-sm font-family-dmsans font-medium text-[#52525B]">
//                       {item.TotalMilkL}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;
"use client";

import { useEffect, useState } from "react";
import HeaderSection from "./components/HeaderSection";
import CardSection from "./components/CardSection";
import PieChartSection from "./components/PieChartSection";
import HealthCheckupTable from "./components/HealthCheckupTable";
import FeedStock from "./components/FeedStock";
import MilkProductionReport from "./components/MilkProductionReport";
import { format } from "date-fns";
import axiosInstance from "../common/axiosInstance";


const COLORS = ["#39823E", "#414141", "#A9E15E"];

type RangeType = {
  startDate: Date | undefined;
  endDate: Date | undefined;
  key: string;
};

const DashboardPage = () => {
  const [selected, setSelected] = useState("Week");
  const [cardData, setCardData] = useState<any[]>([]);
  const [checkupData, setCheckupData] = useState<any[]>([]);
  const [pieData, setPieData] = useState<{ name: string; value: any }[]>([]);
  const labels = ["Week", "Month", "Quarter", "Year"];
  // const date = "2025-06-12";

  const [selectedFeedDays, setSelectedFeedDays] = useState("Week");

  const [progress, setProgress] = useState(60);
  const [feedStockList, setFeedStockList] = useState([]);

  const [skeletonCardLoader, setSkeletonCardLoader] = useState(true);
  const [skeletonTableLoader, setSkeletonTableLoader] = useState(true);
  const [skeletonPieLoader, setSkeletonPieLoader] = useState(true);
  const [skeletonFeedLoader, setSkeletonFeedLoader] = useState(true);
  const [skeletonMilkLoader, setSkeletonMilkLoader] = useState(true);

  const [selectedPieDays, setSelectedPieDays] = useState("Week");
  const [milkSession, setMilkSession] = useState("Overall");
  const [milkTable, setMilkTable] = useState([]);
  const [hasPickedDate, setHasPickedDate] = useState(false);
  const [selectedRange, setSelectedRange] = useState<RangeType[]>([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);

  const handleDateRangeChange = (value: RangeType[]) => {
    console.log("Date range changed:", value);
    setSelectedRange(value);
  };

  const fetchMilkProductionData = async (session: string) => {
    try {
      const res = await axiosInstance.get(
        "/api/dashboard/milk/get-monthly-production-records",
        {
          params: { session },
        }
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
    }finally{
      setSkeletonMilkLoader(false);
    }
  };

  useEffect(() => {
    fetchMilkProductionData(milkSession);
  }, [milkSession]);

  const fetchFeedStockData = async (query: string) => {
    try {
      const res = await axiosInstance.get(
        "/api/dashboard/animal/get-dashboard-feed-stock-records",
        {
          params: { query },
        }
      );

      console.log("Feed Stock API Response:", res.data);
      const records = res.data.totalFeedRecords || [];
      setFeedStockList(records);

      // Extract progress or total % from response
      const { feedStockPercentage = 60 } = res.data;

      setProgress(feedStockPercentage);
    } catch (err) {
      console.error("Error fetching feed stock data:", err);
    } finally{
      setSkeletonFeedLoader(false);
    }
  };

  useEffect(() => {
    fetchFeedStockData(selectedFeedDays);
  }, [selectedFeedDays]);

  const fetchPieData = async (query: string) => {
    try {
      const res = await axiosInstance.get(
        `/api/dashboard/animal/get-graph-data-dashboard-checkup`,
        {
          params: { query },
        }
      );
      const counts = res.data.totalCheckupCounts;

      const transformed = [
        { name: "Cow", value: counts.totalCowCount || 0 },
        { name: "Buffalo", value: counts.totalBuffaloCount || 0 },
        { name: "Goat", value: counts.totalGoatCount || 0 },
      ];

      console.log("Transformed Pie Data:", transformed);
      setPieData(transformed);
    } catch (err) {
      console.error("Error fetching pie chart data:", err);
    } finally {
      setSkeletonPieLoader(false);
    }
  };

  useEffect(() => {
    fetchPieData(selectedPieDays);
  }, [selectedPieDays]);

  const handlePieChange = (newQuery: string) => {
    console.log("newQuery", newQuery);
    setSelectedPieDays(newQuery);
  };

  const handleFeedChange = (value: string) => {
    setSelectedFeedDays(value);
  };

  const fetchCardData = async () => {
    try {
      const fromDate =
        hasPickedDate && selectedRange[0]?.startDate
          ? format(selectedRange[0].startDate, "yyyy-MM-dd")
          : "";
      const toDate =
        hasPickedDate && selectedRange[0]?.endDate
          ? format(selectedRange[0].endDate, "yyyy-MM-dd")
          : "";

      const response = await axiosInstance.get(
        `/api/dashboard/animal/get-data-dashboard-top-section`,
        {
          params: {
            query: selected,
            fromDate,
            toDate,
          },
        }
      );

      console.log("Fetched Data:", response.data);
      setCardData(response.data.cards);
    } catch (error) {
      console.error("API error:", error);
    } finally {
      
        setSkeletonCardLoader(false);
    
    }
  };
  const fetchCheckupData = async () => {
    try {
      const response = await axiosInstance.get(
        "/api/dashboard/animal/get-dashboard-checkup-records",
      );
      console.log("Fetched Data:", response.data);
      setCheckupData(response.data.healthRecords);
    } catch (error) {
      console.error("API error:", error);
    } finally {
      setSkeletonTableLoader(false);
    }
  };

  useEffect(() => {
    fetchCardData();
    setSkeletonCardLoader(true);
  }, [selected, selectedRange]);

  useEffect(() => {
      fetchCheckupData();
      setSkeletonTableLoader(true);
  }, []);

  return (
    <div className="bg-white px-4 sm:px-6 md:px-8 lg:px-10 xl:px-11 py-6 sm:py-8 md:py-10 lg:py-[38px] rounded-[12px] sm:rounded-[16px] md:rounded-[20px]">
      <HeaderSection
        labels={labels}
        selected={selected}
        setSelected={setSelected}
        dateRange={selectedRange}
        setDateRange={handleDateRangeChange}
        hasPickedDate={hasPickedDate}
        setHasPickedDate={setHasPickedDate}
      />
      <CardSection cards={cardData} loading={skeletonCardLoader} count={5}/>
      <div className="flex flex-col items-stretch justify-between w-full gap-6 mt-6 xl:flex-row">
        <HealthCheckupTable
          tablelist={checkupData?.length > 0 ? checkupData : ([] as any[])}
          loading={skeletonTableLoader}
        />
        <PieChartSection
          data={pieData}
          COLORS={COLORS}
          selectedDays={selectedPieDays}
          onChange={handlePieChange}
          loading={skeletonPieLoader}
        />
      </div>

      <div className="flex flex-col justify-between w-full gap-6 mt-6 xl:flex-row">
        <FeedStock
          selectedDays={selectedFeedDays}
          handleChange={handleFeedChange}
          progress={progress}
          data={feedStockList}
          loading={skeletonFeedLoader}
        />
        <MilkProductionReport
          table={milkTable}
          session={milkSession}
          setSession={setMilkSession}
          loading={skeletonMilkLoader}
        />
      </div>
    </div>
  );
};

export default DashboardPage;
