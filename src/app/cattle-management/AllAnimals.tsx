// "use client";

// import sortByImg from "@/assets/sortByImg.png";
// import Image from "next/image";
// import dropDown from "@/assets/sortDropDown.png";
// import filterImg from "@/assets/filterImg.png";
// import arrow from "@/assets/cattle-dashboard-arrow.png";
// import { useEffect, useRef, useState } from "react";
// import rowDataArrow from "@/assets/row-data-arrow.png";
// import { format, parseISO } from "date-fns";
// import lowerExceptFirst from "../common/lowerExceptFirst";
// import { useRouter } from "next/navigation";
// import rightClick from "@/assets/pagination-right.png";
// import leftClick from "@/assets/pagination-left.png";
// import whiteDropDown from "@/assets/white-drop-down.png";
// import whitePlus from "@/assets/white-plus.png";
// import axios from "axios";
// import increase from "@/assets/increase.png";
// import decrease from "@/assets/decrese.png";
// import Skeleton from "react-loading-skeleton";
// import "react-loading-skeleton/dist/skeleton.css";

// type Animal = {
//   id: number;
//   cattleName: string;
//   healthStatus: string;
//   type: string;
//   weight: number;
//   active: true;
//   snf: string;
//   image1: string;
//   image2: string;
//   fatherInsemination: string;
//   parent: string;
//   breed: string;
//   birthDate: string;
//   farmEntryDate: string;
//   purchaseAmount: string;
//   vendorName: string;
//   createdAt: string;
//   updatedAt: string;
//   userId: number;
//   averageMilk: number;
//   totalPages: number;
//   percentage: number;
//   status: string;
// };

// const breeds = [
//   "COW",
//   "BUFFALO",
//   "GOAT",
//   "KARAMPASU",
//   "KANNI_ADU",
//   "SALEM_BLACK",
//   "TELLICHERRY",
//   "KANGAYAM",
//   "UMBLACHERY",
//   "BARGUR",
//   "HALLIKAR",
//   "ONGOLE",
//   "MURRAH",
//   "SURTI",
//   "MEHSANA",
//   "LOCAL_NON_DESCRIPT",
// ];

// const AllAnimals = () => {
//   const API_URI = process.env.NEXT_PUBLIC_BACKEND_API_URI;
//   const [animalsData, setAnimalData] = useState([]) as any;
//   const [page, setPage] = useState(1);
//   const [sortByValue, setSortByValue] = useState("");
//   const [filterValue, setFilterValue] = useState("");
//   const [skeletonLoader, setSkeletonLoader] = useState(true);

//   // sortBy and filter options
//   const selectRef = useRef<HTMLSelectElement>(null);
//   const filterSelectRef = useRef<HTMLSelectElement>(null);

//   const handleLabelClick = () => {
//     // Try to trigger click/focus
//     if (selectRef.current) {
//       selectRef.current.focus(); // triggers focus
//       selectRef.current.click(); // helps on some browsers like Safari
//     }
//   };

//   const handleFilterClick = () => {
//     if (filterSelectRef.current) {
//       filterSelectRef.current.focus();
//       filterSelectRef.current.click();
//     }
//   };

//   const router = useRouter();

//   const getPaginationRange = () => {
//     const delta = 1;
//     const total = animalsData?.[0]?.totalPages || 1;

//     // Full range from 1 to total
//     const allPages = Array.from({ length: total }, (_, i) => i + 1);

//     // Filter to include: first, last, current ± delta
//     const visiblePages = allPages.filter(
//       (i) => i === 1 || i === total || (i >= page - delta && i <= page + delta)
//     );

//     // Remove duplicates and sort
//     return Array.from(new Set(visiblePages)).sort((a, b) => a - b);
//   };

//   useEffect(() => {
//     axios
//       .get(`${API_URI}/api/dashboard/animal/all-animals/${page || 1}`, {
//         withCredentials: true,
//       })
//       .then((res) => setAnimalData(res?.data?.allCattles))
//       .catch(() => router.replace("/login"))
//       .finally(() => setSkeletonLoader(false));
//   }, [page]);

//   // Handling the sortby and filter along with pagination

//   useEffect(() => {
//     setPage(1);
//     setSkeletonLoader(true);
//   }, [sortByValue, filterValue]);

//   const fetchSortData = () => {
//     axios
//       .get(
//         `${API_URI}/api/dashboard/animal/all-animals/${page}?sortBy=${sortByValue}`,
//         { withCredentials: true }
//       )
//       .then((res) => setAnimalData(res?.data?.allCattles))
//       .catch((err) => console.log(err))
//       .finally(() => setSkeletonLoader(false));
//   };

//   const fetchFilterData = () => {
//     axios
//       .get(
//         `${API_URI}/api/dashboard/animal/all-animals/${page}?filter=${filterValue}`,
//         { withCredentials: true }
//       )
//       .then((res) => setAnimalData(res?.data?.allCattles))
//       .catch((err) => console.log(err))
//       .finally(() => setSkeletonLoader(false));
//   };

//   useEffect(() => {
//     fetchSortData();
//     setSkeletonLoader(true);
//   }, [page, sortByValue]);

//   useEffect(() => {
//     fetchFilterData();
//     setSkeletonLoader(true);
//   }, [page, filterValue]);

//   return (
//     <div className="rounded-[20px] bg-[#FFFFFF] py-6">
//       <div className="flex items-start justify-between gap-4 mx-4 lg:items-end cattle-management-options-for-responsive lg:flex-row lg:gap-0 md:mx-8">
//         <div>
//           <h1 className="font-dmSans text-[24px] xxs:text-[28px] text-[#4A4A4A] font-[600]">
//             Cattle Management
//           </h1>
//           <div className="flex items-center gap-2 overflow-y-auto">
//             <p
//               className="text-para text-[16px] font-[500] hover:text-primary cursor-pointer"
//               onClick={() => router.push("/dashboard")}
//             >
//               Dashboard
//             </p>
//             <Image src={arrow} alt="arrow" className="w-4 h-auto" />
//             <p className="text-primary text-[16px] font-[500] text-nowrap">
//               Cattle Management
//             </p>
//           </div>
//         </div>

//         <div className="flex items-end gap-3 cattle-management-options">
//           {/* sort data */}
//           <div className="relative inline-block">
//             <label
//               htmlFor="sortBy"
//               onClick={handleLabelClick}
//               className="border border-para flex gap-2 items-center rounded-lg py-[9px] px-2.5 justify-between cursor-pointer"
//             >
//               <Image
//                 src={sortByImg}
//                 alt="sort-image"
//                 width={20}
//                 className="h-auto"
//               />
//               <p className="font-[500] text-sm text-para">Sort By</p>
//               <Image
//                 src={dropDown}
//                 alt="drop-down"
//                 width={20}
//                 className="h-auto"
//               />
//             </label>

//             <select
//               ref={selectRef}
//               id="sortBy"
//               className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
//               onChange={(e) => setSortByValue(e.target.value)}
//             >
//               <option value="name-asc">Ascending Order</option>
//               <option value="name-desc">Descending Order</option>
//               <option value="newest">Recently Added</option>
//               <option value="oldest">Oldest Added</option>
//             </select>
//           </div>

//           {/* Filter data */}
//           <div className="relative">
//             <label
//               onClick={handleFilterClick}
//               className="flex gap-2 items-center rounded-lg py-[10px] px-2.5 bg-[#4A4A4A] justify-between cursor-pointer"
//             >
//               <Image
//                 src={filterImg}
//                 alt="filter-image"
//                 width={20}
//                 className="h-auto"
//               />
//               <p className="font-[500] text-white text-sm">Filter</p>
//               <Image
//                 src={whiteDropDown}
//                 alt="drop-down"
//                 width={20}
//                 className="h-auto"
//               />
//             </label>

//             <select
//               ref={filterSelectRef}
//               className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
//               onChange={(e) => setFilterValue(e.target.value)}
//             >
//               {breeds.map((eachBreed) => (
//                 <option
//                   key={eachBreed}
//                   value={eachBreed}
//                   className="bg-[#4A4A4A] text-white"
//                 >
//                   {eachBreed}
//                 </option>
//               ))}
//             </select>
//           </div>

//           {/* add new cattle */}
//           <div
//             className=" bg-primary cursor-pointer flex gap-2 items-center rounded-lg py-[10px] px-3.5 justify-center"
//             onClick={() => router.push("/cattle-management/add-new-cattle")}
//           >
//             <Image src={whitePlus} alt="add" className="w-[20px] h-auto" />
//             <p className="text-sm text-white font-[500] text-nowrap">
//               Add Cattle
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Cattle Table */}
//       <div className="max-h-[255px] lg:max-h-[250px] llg:max-h-[312px] xl:max-h-[320px] overflow-y-auto">
//         {skeletonLoader
//           ? Array.from({ length: 5 }).map((_, idx) => (
//               <div key={idx}>
//                 <div className="grid grid-cols-[2fr_3fr_4fr_4fr_3fr_4fr_3fr_3fr_2fr] py-3 text-[14px] font-medium whitespace-nowrap items-center mx-6">
//                   <div className="flex w-10 h-10 overflow-hidden rounded-full">
//                     <Skeleton circle height={40} width={40} />
//                   </div>

//                   <Skeleton height={20} width={60} />
//                   <Skeleton height={20} width={80} />
//                   <Skeleton height={20} width={100} />
//                   <Skeleton height={20} width={70} />

//                   <div className="pl-2">
//                     <Skeleton height={32} width={90} borderRadius={9999} />
//                   </div>

//                   <Skeleton height={20} width={50} />

//                   <div className="flex items-center gap-2">
//                     <Skeleton height={20} width={40} />
//                     <Skeleton height={16} width={16} />
//                     <Skeleton height={20} width={40} />
//                   </div>

//                   <div className="flex justify-center">
//                     <Skeleton circle height={24} width={24} />
//                   </div>
//                 </div>
//                 <div className="w-full">
//                   <hr className="border rounded-lg border-para opacity-20" />
//                 </div>
//               </div>
//             ))
//           : animalsData?.length > 0 ?
//             animalsData?.map((eachAnimal: Animal) => (
//               <div key={eachAnimal.id}>
//                 <div
//                   className="grid grid-cols-[2fr_3fr_4fr_4fr_3fr_4fr_3fr_3fr_2fr] py-3 text-[#4A4A4A]
//             text-[14px] font-medium whitespace-nowrap items-center mx-6"
//                 >
//                   <div className="w-10 h-10 rounded-[50%] overflow-hidden flex object-cover">
//                     <Image
//                       src={eachAnimal.image1}
//                       width={100}
//                       height={100}
//                       alt="image1"
//                       className="object-cover rounded-[50%]"
//                     />
//                   </div>

//                   <p>{lowerExceptFirst(eachAnimal.type)}</p>
//                   <p>{"#" + eachAnimal.cattleName}</p>
//                   <p>
//                     {format(parseISO(eachAnimal.birthDate), "MMM dd, yyyy")}
//                   </p>
//                   <p>{lowerExceptFirst(eachAnimal.breed)}</p>
//                   <p className="pl-2">
//                     <span
//                       className={`text-[14px] rounded-full w-fit px-4 py-2 ${
//                         eachAnimal.healthStatus === "HEALTHY"
//                           ? "bg-[#00897B] text-white"
//                           : "bg-[#FBC02D] text-black"
//                       }`}
//                     >
//                       {lowerExceptFirst(eachAnimal.healthStatus)}
//                     </span>
//                   </p>

//                   <p>{eachAnimal.weight}</p>

//                   <div className="flex items-center gap-1">
//                     <p>{eachAnimal?.averageMilk?.toFixed(2)}</p>
//                     <div className="flex items-center gap-1">
//                       {eachAnimal?.status === "increase" && (
//                         <>
//                           <Image
//                             alt="increase"
//                             src={increase}
//                             className="w-[16px] h-[18px]"
//                           />
//                           <p className="text-[14px] text-primary">
//                             {eachAnimal?.percentage}%
//                           </p>
//                         </>
//                       )}
//                       {eachAnimal?.status === "decrease" && (
//                         <>
//                           <Image
//                             alt="decrease"
//                             src={decrease}
//                             className="w-[16px] h-[18px]"
//                           />
//                           <p className="text-[14px] text-[#D64545]">
//                             {eachAnimal?.percentage}%
//                           </p>
//                         </>
//                       )}
//                     </div>
//                   </div>

//                   <div
//                     className="flex justify-center"
//                     onClick={() =>
//                       router.push(`cattle-management/${eachAnimal.cattleName}`)
//                     }
//                   >
//                     <button className="bg-[#0E9347] rounded px-1 py-1">
//                       <Image
//                         src={rowDataArrow}
//                         alt="arrow"
//                         width={18}
//                         height={18}
//                       />
//                     </button>
//                   </div>
//                 </div>
//                 <div className="w-full">
//                   <hr className="border rounded-lg border-para opacity-20" />
//                 </div>
//               </div>
//             )): <div className="flex justify-center">
//               <p className="mt-10 text-center text-gray-500">No animals found</p></div>}
//       </div>

//       {/*  Pagination */}

//       <div className="flex flex-col items-center justify-between gap-2 mx-6 mt-4 ssm:flex-row">
//         <p className="text-sm">
//           Showing 1 to 25 of {animalsData?.[0]?.totalAnimalCount} entries
//         </p>
//         <div className="flex items-center gap-5">
//           <button
//             onClick={() => setPage(page - 1)}
//             className="cursor-pointer border-para rounded-[8px] border px-2 py-1 disabled:cursor-auto"
//             disabled={page === 1}
//           >
//             <Image src={leftClick} alt="left" className="w-[8px] h-auto" />
//           </button>

//           {getPaginationRange().map((eachPage, idx) => (
//             <button
//               key={idx}
//               onClick={() => setPage(eachPage)}
//               className={`w-6 h-6 flex items-center justify-center rounded text-sm font-dmSans ${
//                 page === eachPage
//                   ? "bg-primary text-white"
//                   : "bg-white text-black"
//               }`}
//             >
//               {eachPage}
//             </button>
//           ))}

//           <button
//             onClick={() => setPage(page + 1)}
//             className="cursor-pointer border-para rounded-[8px] border px-2 py-1 disabled:cursor-auto"
//             disabled={page === animalsData?.[0]?.totalPages}
//           >
//             <Image src={rightClick} alt="left" className="w-[8px] h-auto" />
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AllAnimals;

// "use client";

// import sortByImg from "@/assets/sortByImg.png";
// import Image from "next/image";
// import dropDown from "@/assets/sortDropDown.png";
// import filterImg from "@/assets/filterImg.png";
// import arrow from "@/assets/cattle-dashboard-arrow.png";
// import { useEffect, useRef, useState } from "react";
// import rowDataArrow from "@/assets/row-data-arrow.png";
// import { format, parseISO } from "date-fns";
// import lowerExceptFirst from "../common/lowerExceptFirst";
// import { useRouter } from "next/navigation";
// import rightClick from "@/assets/pagination-right.png";
// import leftClick from "@/assets/pagination-left.png";
// import whiteDropDown from "@/assets/white-drop-down.png";
// import whitePlus from "@/assets/white-plus.png";
// import axios from "axios";
// import increase from "@/assets/increase.png";
// import decrease from "@/assets/decrese.png";
// import Skeleton from "react-loading-skeleton";
// import "react-loading-skeleton/dist/skeleton.css";
// import Filter from "./Filter";

// type Animal = {
//   id: number;
//   cattleName: string;
//   healthStatus: string;
//   type: string;
//   weight: number;
//   active: true;
//   snf: string;
//   image1: string;
//   image2: string;
//   fatherInsemination: string;
//   parent: string;
//   breed: string;
//   birthDate: string;
//   farmEntryDate: string;
//   purchaseAmount: string;
//   vendorName: string;
//   createdAt: string;
//   updatedAt: string;
//   userId: number;
//   averageMilk: number;
//   totalPages: number;
//   percentage: number;
//   status: string;
// };

// const breeds = [
//   "COW",
//   "BUFFALO",
//   "GOAT",
//   "KARAMPASU",
//   "KANNI_ADU",
//   "SALEM_BLACK",
//   "TELLICHERRY",
//   "KANGAYAM",
//   "UMBLACHERY",
//   "BARGUR",
//   "HALLIKAR",
//   "ONGOLE",
//   "MURRAH",
//   "SURTI",
//   "MEHSANA",
//   "LOCAL_NON_DESCRIPT",
// ];

// type OptionType = {
//   value: string;
//   label: string;
// };

// // Filter state type
// type FilterState = {
//   selectedCows: OptionType[];
//   selectedBreeds: OptionType[];
//   selectedHealth: OptionType[];
//   fromDate: Date | null;
//   toDate: Date | null;
// };

// const AllAnimals = () => {
//   const API_URI = process.env.NEXT_PUBLIC_BACKEND_API_URI;
//   const [animalsData, setAnimalData] = useState([]) as any;
//   const [page, setPage] = useState(1);
//   const [sortByValue, setSortByValue] = useState("");
//   const [filterValue, setFilterValue] = useState("");
//   const [skeletonLoader, setSkeletonLoader] = useState(true);

//   // sortBy and filter options
//   const selectRef = useRef<HTMLSelectElement>(null);
//   const filterSelectRef = useRef<HTMLSelectElement>(null);

//    const [filterState, setFilterState] = useState<FilterState>({
//     selectedCows: [],
//     selectedBreeds: [],
//     selectedHealth: [],
//     fromDate: null,
//     toDate: null,
//   });

//   const buildFilterQuery = () => {
//     const params = new URLSearchParams();

//     if (sortByValue) {
//       params.append('sortBy', sortByValue);
//     }

//     if (filterState.fromDate) {
//       params.append('fromDate', filterState.fromDate.toISOString().split('T')[0]);
//     }

//     if (filterState.toDate) {
//       params.append('toDate', filterState.toDate.toISOString().split('T')[0]);
//     }

//     // Add cow filters
//     if (filterState.selectedCows.length > 0) {
//       const cowValues = filterState.selectedCows.map(cow => cow.value.toUpperCase()).join(', ');
//       params.append('filter', cowValues);
//     }

//     // Add health filters
//     if (filterState.selectedHealth.length > 0) {
//       const healthValues = filterState.selectedHealth.map(health => health.value.toUpperCase()).join(', ');
//       params.append('filter', healthValues);
//     }

//     // Add breed filters
//     if (filterState.selectedBreeds.length > 0) {
//       const breedValues = filterState.selectedBreeds.map(breed => breed.value.toUpperCase()).join(', ');
//       params.append('filter', breedValues);
//     }

//     return params.toString();
//   };

//   const handleLabelClick = () => {
//     // Try to trigger click/focus
//     if (selectRef.current) {
//       selectRef.current.focus(); // triggers focus
//       selectRef.current.click(); // helps on some browsers like Safari
//     }
//   };

//   const handleFilterClick = () => {
//     if (filterSelectRef.current) {
//       filterSelectRef.current.focus();
//       filterSelectRef.current.click();
//     }
//   };

//   const router = useRouter();

//   const getPaginationRange = () => {
//     const delta = 1;
//     const total = animalsData?.[0]?.totalPages || 1;

//     // Full range from 1 to total
//     const allPages = Array.from({ length: total }, (_, i) => i + 1);

//     // Filter to include: first, last, current ± delta
//     const visiblePages = allPages.filter(
//       (i) => i === 1 || i === total || (i >= page - delta && i <= page + delta)
//     );

//     // Remove duplicates and sort
//     return Array.from(new Set(visiblePages)).sort((a, b) => a - b);
//   };

//   useEffect(() => {
//     axios
//       .get(`${API_URI}/api/dashboard/animal/all-animals/${page || 1}`, {
//         withCredentials: true,
//       })
//       .then((res) => setAnimalData(res?.data?.allCattles))
//       .catch(() => router.replace("/login"))
//       .finally(() => setSkeletonLoader(false));
//   }, [page]);

//   // Handling the sortby and filter along with pagination

//   useEffect(() => {
//     setPage(1);
//     setSkeletonLoader(true);
//   }, [sortByValue, filterValue]);

//   const fetchSortData = () => {
//     axios
//       .get(
//         `${API_URI}/api/dashboard/animal/all-animals/${page}?sortBy=${sortByValue}`,
//         { withCredentials: true }
//       )
//       .then((res) => setAnimalData(res?.data?.allCattles))
//       .catch((err) => console.log(err))
//       .finally(() => setSkeletonLoader(false));
//   };

//   const fetchFilterData = async () => {
//     setSkeletonLoader(true);
//     console.log("Filter state:", filterState)
//     console.log("Query params:", buildFilterQuery())
//     try {
//       const queryParams = buildFilterQuery();
//       const url = `${API_URI}/api/dashboard/animal/all-animals/${page}${queryParams ? `?${queryParams}` : ''}`;

//       console.log('API URL:', url);

//       const response = await axios.get(url, { withCredentials: true });
//       setAnimalData(response?.data?.allCattles || []);
//     } catch (error) {
//       console.error('Error fetching data:', error);
//       setAnimalData([]);
//     } finally {
//       setSkeletonLoader(false);
//     }
//   };

//   useEffect(() => {
//     fetchSortData();
//     setSkeletonLoader(true);
//   }, [page, sortByValue]);

//   useEffect(() => {
//     fetchFilterData();
//     setSkeletonLoader(true);
//   }, [page, filterState]);

"use client";

import sortByImg from "@/assets/sortByImg.png";
import Image from "next/image";
import dropDown from "@/assets/sortDropDown.png";
import filterImg from "@/assets/filterImg.png";
import arrow from "@/assets/cattle-dashboard-arrow.png";
import { useEffect, useRef, useState } from "react";
import rowDataArrow from "@/assets/row-data-arrow.png";
import { format, parseISO } from "date-fns";
import lowerExceptFirst from "../common/lowerExceptFirst";
import { useRouter } from "next/navigation";
import rightClick from "@/assets/pagination-right.png";
import leftClick from "@/assets/pagination-left.png";
import whiteDropDown from "@/assets/white-drop-down.png";
import whitePlus from "@/assets/white-plus.png";
import increase from "@/assets/increase.png";
import decrease from "@/assets/decrese.png";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Filter from "./components/Filter";
import Select from "react-select";
import axiosInstance from "../common/axiosInstance";
import RemoveUnderScore from "@/components/RemoveUnderScore";
import FormatDate from "@/components/FormatedDate";

type Animal = {
  id: number;
  cattleName: string;
  healthStatus: string;
  type: string;
  weight: number;
  active: true;
  snf: string;
  image1: string;
  image2: string;
  fatherInsemination: string;
  parent: string;
  breed: string;
  birthDate: string;
  farmEntryDate: string;
  purchaseAmount: string;
  vendorName: string;
  createdAt: string;
  updatedAt: string;
  userId: number;
  averageMilk: number;
  totalPages: number;
  percentage: number;
  status: string;
};

const breeds = [
  "COW",
  "BUFFALO",
  "GOAT",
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

type OptionType = {
  value: string;
  label: string;
};

// Filter state type
type FilterState = {
  selectedCows: OptionType[];
  selectedBreeds: OptionType[];
  selectedHealth: OptionType[];
  fromDate: Date | null;
  toDate: Date | null;
};

const AllAnimals = () => {
  const API_URI = process.env.NEXT_PUBLIC_BACKEND_API_URI;
  const [animalsData, setAnimalData] = useState([]) as any;
  const [page, setPage] = useState(1);
  const [sortByValue, setSortByValue] = useState("");
  const [skeletonLoader, setSkeletonLoader] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const selectRef = useRef<HTMLSelectElement>(null);

  const [filterState, setFilterState] = useState<FilterState>({
    selectedCows: [],
    selectedBreeds: [],
    selectedHealth: [],
    fromDate: null,
    toDate: null,
  });

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const buildFilterQuery = () => {
    const params = new URLSearchParams();

    if (sortByValue) {
      params.append("sortBy", sortByValue);
    }

    if (filterState.fromDate) {
      params.append("fromDate", FormatDate(filterState.fromDate));
    }
    if (filterState.toDate) {
      params.append("toDate", FormatDate(filterState.toDate));
    }

    if (filterState.selectedCows.length > 0) {
      const cowValues = filterState.selectedCows
        .map((cow) => cow.value.toUpperCase())
        .join(",");
      params.append("filter", cowValues); // 1st filter param
    }

    // Append health status filter
    if (filterState.selectedHealth.length > 0) {
      const healthValues = filterState.selectedHealth
        .map((health) => health.value.toUpperCase())
        .join(",");
      params.append("filter", healthValues); // 2nd filter param
    }

    // Append breed filter
    if (filterState.selectedBreeds.length > 0) {
      const breedValues = filterState.selectedBreeds
        .map((breed) => breed.value.toUpperCase())
        .join(",");
      params.append("filter", breedValues); // 3rd filter param
    }

    return params.toString();
  };

  const handleLabelClick = () => {
    // Try to trigger click/focus
    if (selectRef.current) {
      selectRef.current.focus(); // triggers focus
      selectRef.current.click(); // helps on some browsers like Safari
    }
  };

  const router = useRouter();

  const pageSize = 25;

  const getStartEntry = () => {
    return (page - 1) * pageSize + 1;
  };

  const getPaginationRange = () => {
    const delta = 1;
    const total = animalsData?.[0]?.totalPages || 1;

    // Full range from 1 to total
    const allPages = Array.from({ length: total }, (_, i) => i + 1);

    // Filter to include: first, last, current ± delta
    const visiblePages = allPages.filter(
      (i) => i === 1 || i === total || (i >= page - delta && i <= page + delta)
    );

    // Remove duplicates and sort
    return Array.from(new Set(visiblePages)).sort((a, b) => a - b);
  };

  // Fetch initial data
  useEffect(() => {
    axiosInstance
      .get(`/api/dashboard/animal/all-animals/${page || 1}`)
      .then((res) => setAnimalData(res?.data?.allCattles))
      .catch(() => router.replace("/login"))
      .finally(() => setSkeletonLoader(false));
  }, [page]);

  // Handle sort by changes
  useEffect(() => {
    if (sortByValue) {
      setPage(1);
      setSkeletonLoader(true);
      fetchSortData();
    }
  }, [sortByValue]);

  const fetchSortData = () => {
    axiosInstance
      .get(`/api/dashboard/animal/all-animals/${page}?sortBy=${sortByValue}`)
      .then((res) => setAnimalData(res?.data?.allCattles))
      .catch((err) => console.log(err))
      .finally(() => setSkeletonLoader(false));
  };

  // Handle filter application
  const handleApplyFilters = (newFilterState: FilterState) => {
    console.log("New filter state:", newFilterState);
    setFilterState(newFilterState);
    setPage(1);
  };

  const fetchFilterData = async () => {
    setSkeletonLoader(true);
    console.log("Filter state:", filterState);
    console.log("Query params:", buildFilterQuery());

    try {
      const queryParams = buildFilterQuery();
      const url = `${API_URI}/api/dashboard/animal/all-animals/${page}${
        queryParams ? `?${queryParams}` : ""
      }`;

      console.log("API URL:", url);

      const response = await axiosInstance.get(url);
      setAnimalData(response?.data?.allCattles || []);
    } catch (error) {
      console.error("Error fetching data:", error);
      setAnimalData([]);
    } finally {
      setSkeletonLoader(false);
    }
  };

  // Fetch data when filters change
  useEffect(() => {
    fetchFilterData();
  }, [page, filterState]);

  // Fetch sort data when page changes (for sorted data)
  useEffect(() => {
    if (sortByValue && !hasActiveFilters()) {
      fetchSortData();
    }
  }, [page]);

  const hasActiveFilters = () => {
    return (
      filterState.selectedCows.length > 0 ||
      filterState.selectedBreeds.length > 0 ||
      filterState.selectedHealth.length > 0 ||
      filterState.fromDate ||
      filterState.toDate
    );
  };

  const sortOptions = [
    { value: "name-asc", label: "Name (A-Z)" },
    { value: "name-desc", label: "Name (Z-A)" },
    { value: "newest", label: "Recently Added" },
    { value: "oldest", label: "Oldest Added" },
  ];

  const selectedOption = sortOptions.find((opt) => opt.value === sortByValue);

  const customStyles = {
    control: () => ({}), // Hide default control
    menu: (base: any) => ({
      ...base,
      marginTop: "0px",
      zIndex: 50,
      position: "absolute",
      minWidth: "160px",
    }),
    option: (base: any, state: any) => ({
      ...base,
      backgroundColor: state.isSelected
        ? "#2563eb" // selected bg
        : state.isFocused
        ? "#e0e7ff" // focused bg
        : "white",
      color: state.isSelected ? "#F5F5F5" : "#1f2937", // selected/focused text
      cursor: "pointer",
      fontSize: "14px",
      padding: "8px 12px",
    }),
    singleValue: () => ({}), // Hide selected value
    placeholder: () => ({}), // Hide placeholder
    indicatorsContainer: () => ({}),
    dropdownIndicator: () => ({}),
    valueContainer: () => ({}),
    input: () => ({}),
  };

  return (
    <div className="rounded-[20px] bg-[#FFFFFF] py-6">
      <div className="flex items-start justify-between gap-4 mx-4 lg:items-end cattle-management-options-for-responsive lg:flex-row lg:gap-0 md:mx-8">
        <div>
          <h1 className="font-dmSans text-[24px] xxs:text-[28px] text-[#4A4A4A] font-[600]">
            Cattle Management
          </h1>
          <div className="flex items-center gap-2 overflow-y-auto">
            <p
              className="text-para text-[16px] font-[500] hover:text-primary cursor-pointer"
              onClick={() => router.push("/dashboard")}
            >
              Dashboard
            </p>
            <Image src={arrow} alt="arrow" className="w-4 h-auto" />
            <p className="text-primary text-[16px] font-[500] text-nowrap">
              Cattle Management
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 cattle-management-options">
          {/* Sort By */}
          <div className="relative inline-block" ref={wrapperRef}>
            {/* Custom trigger */}
            <div
              onClick={() => setMenuOpen((prev) => !prev)}
              className="border border-[#9CA3AF] flex gap-2 items-center rounded-lg py-[9px] px-2.5 justify-between cursor-pointer hover:border-[#6B7280] transition-colors duration-200 min-w-[140px]"
            >
              <Image src={sortByImg} alt="sort" width={20} height={20} />
              <p className="font-medium text-sm text-[#6B7280] whitespace-nowrap">
                Sort By
              </p>
              <Image src={dropDown} alt="dropdown" width={20} height={20} />
            </div>

            {/* Hidden select with only dropdown menu */}
            <div className="absolute left-0 top-full">
              <Select
                options={sortOptions}
                value={selectedOption}
                onChange={(selected) => {
                  setSortByValue(selected?.value || "");
                  setMenuOpen(false);
                }}
                menuIsOpen={menuOpen}
                onMenuClose={() => setMenuOpen(false)}
                styles={customStyles}
                isSearchable={false}
                components={{ Control: () => null }}
              />
            </div>
          </div>

          {/* Filter */}
          <Filter
            filterState={filterState}
            onApplyFilters={handleApplyFilters}
          />

          {/* Add New Cattle */}
          <div
            className="bg-[#39823E] cursor-pointer flex gap-2 items-center rounded-lg py-[10px] px-3.5 justify-center hover:bg-[#2d6b32] transition-colors duration-200 min-w-[120px]"
            onClick={() => router.push("/cattle-management/add-new-cattle")}
          >
            <Image src={whitePlus} alt="add" className="w-[20px] h-auto" />
            <p className="text-sm text-white font-[500] text-nowrap">
              Add Cattle
            </p>
          </div>
        </div>
      </div>

      {/* table data */}
      <div className="mt-6 overflow-x-auto">
        <div className="min-w-[900px] w-full">
          {/* Heading row */}
          <div className="grid grid-cols-[2fr_3fr_4fr_4fr_3fr_4fr_3fr_3fr_2fr] bg-[#F1F6F2] py-3 px-2 text-heading text-[14px] whitespace-nowrap font-[500]  rounded-xl mx-4">
            <p></p>
            <p className="truncate" title="Cattle Type">
              Cattle Type
            </p>
            <p className="truncate" title="Cattle ID">
              Cattle ID
            </p>
            <p className="truncate" title="Farm Entry Date">
              Farm Entry Date
            </p>
            <p className="truncate" title="Breed">
              Breed
            </p>
            <p className="truncate" title="Health Status">
              Health Status
            </p>
            <p className="truncate" title="Weight">
              Weight
            </p>
            <p className="truncate" title="Average Milk">
              Average Milk
            </p>
            <p></p>
          </div>

          <div className="max-h-[455px] lg:max-h-[250px] llg:max-h-[312px] xl:max-h-[400px] xll:max-h-[550px] overflow-y-auto">
            {skeletonLoader ? (
              Array.from({ length: 5 }).map((_, idx) => (
                <div key={idx}>
                  <div className="grid grid-cols-[2fr_3fr_4fr_4fr_3fr_4fr_3fr_3fr_2fr] py-3 text-[14px] font-medium whitespace-nowrap items-center mx-6">
                    <div className="flex w-10 h-10 overflow-hidden rounded-full">
                      <Skeleton circle height={40} width={40} />
                    </div>

                    <Skeleton height={20} width={60} />
                    <Skeleton height={20} width={80} />
                    <Skeleton height={20} width={100} />
                    <Skeleton height={20} width={70} />

                    <div className="pl-2">
                      <Skeleton height={32} width={90} borderRadius={9999} />
                    </div>

                    <Skeleton height={20} width={50} />

                    <div className="flex items-center gap-2">
                      <Skeleton height={20} width={40} />
                      <Skeleton height={16} width={16} />
                      <Skeleton height={20} width={40} />
                    </div>

                    <div className="flex justify-center">
                      <Skeleton circle height={24} width={24} />
                    </div>
                  </div>
                  <div className="w-full">
                    <hr className="border rounded-lg border-para opacity-20" />
                  </div>
                </div>
              ))
            ) : animalsData?.length > 0 ? (
              animalsData?.map((eachAnimal: Animal) => (
                <div key={eachAnimal.id}>
                  {/* dynamic row data */}
                  <div
                    className="grid grid-cols-[2fr_3fr_4fr_4fr_3fr_4fr_3fr_3fr_2fr] py-3 text-[#4A4A4A]
            text-[14px] font-medium whitespace-nowrap items-center mx-6 overflow-x-auto"
                  >
                    <div className="w-10 h-10 rounded-[50%] overflow-hidden flex object-cover">
                      <Image
                        src={eachAnimal.image1}
                        width={100}
                        height={100}
                        alt="image1"
                        className="object-cover rounded-[50%]"
                      />
                    </div>

                    <p
                      className="truncate"
                      title={lowerExceptFirst(eachAnimal.type)}
                    >
                      {lowerExceptFirst(eachAnimal.type)}
                    </p>
                    <p className="truncate" title={`#${eachAnimal.cattleName}`}>
                      {"#" + eachAnimal.cattleName}
                    </p>
                    <p
                      className="truncate"
                      title={format(
                        parseISO(eachAnimal.farmEntryDate),
                        "MMM dd, yyyy"
                      )}
                    >
                      {format(
                        parseISO(eachAnimal.farmEntryDate),
                        "MMM dd, yyyy"
                      )}
                    </p>
                    <p
                      className="truncate"
                      title={RemoveUnderScore(eachAnimal.breed)}
                    >
                      {RemoveUnderScore(eachAnimal.breed)}
                    </p>
                    <p
                      className="py-2 pl-2 truncate"
                      title={lowerExceptFirst(eachAnimal.healthStatus)}
                    >
                      <span
                        className={`text-[14px] rounded-full w-fit px-4 py-2 ${
                          eachAnimal.healthStatus === "HEALTHY"
                            ? "bg-[#00897B] text-white py-2"
                            : "bg-[#FBC02D] text-black py-2"
                        }`}
                      >
                        {lowerExceptFirst(eachAnimal.healthStatus)}
                      </span>
                    </p>

                    <p className="truncate">{eachAnimal.weight}</p>

                    <div className="flex items-center gap-1">
                      <p className="truncate">
                        {eachAnimal?.averageMilk?.toFixed(2)}
                      </p>
                      <div className="flex items-center gap-1">
                        {eachAnimal?.status === "increase" && (
                          <>
                            <Image
                              alt="increase"
                              src={increase}
                              className="w-[16px] h-[18px]"
                            />
                            <p className="text-[14px] text-primary">
                              {eachAnimal?.percentage}%
                            </p>
                          </>
                        )}
                        {eachAnimal?.status === "decrease" && (
                          <>
                            <Image
                              alt="decrease"
                              src={decrease}
                              className="w-[16px] h-[18px]"
                            />
                            <p className="text-[14px] text-[#D64545]">
                              {eachAnimal?.percentage}%
                            </p>
                          </>
                        )}
                      </div>
                    </div>

                    <div
                      className="flex justify-center"
                      onClick={() =>
                        router.push(
                          `cattle-management/${eachAnimal.cattleName}`
                        )
                      }
                    >
                      <button className="bg-[#0E9347] rounded px-1 py-1">
                        <Image
                          src={rowDataArrow}
                          alt="arrow"
                          width={18}
                          height={18}
                        />
                      </button>
                    </div>
                  </div>
                  <div className="w-full">
                    <hr className="border rounded-lg border-para opacity-20" />
                  </div>
                </div>
              ))
            ) : (
              <div className="flex justify-center">
                <p className="mt-10 text-center text-gray-500">
                  No animals found
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/*  Pagination */}

      <div className="flex flex-col items-center justify-between gap-2 mx-6 mt-4 ssm:flex-row">
        <p className="text-sm">
          Showing {getStartEntry()} to {pageSize * page} of{" "}
          {animalsData?.[0]?.totalAnimalCount} entries
        </p>
        <div className="flex items-center gap-5">
          <button
            onClick={() => setPage(page - 1)}
            className="cursor-pointer border-para rounded-[8px] border px-2 py-1 disabled:cursor-auto"
            disabled={page === 1}
          >
            <Image src={leftClick} alt="left" className="w-[8px] h-auto" />
          </button>

          {getPaginationRange().map((eachPage, idx) => (
            <button
              key={idx}
              onClick={() => setPage(eachPage)}
              className={`w-6 h-6 flex items-center justify-center rounded text-sm font-dmSans ${
                page === eachPage
                  ? "bg-primary text-white"
                  : "bg-white text-black"
              }`}
            >
              {eachPage}
            </button>
          ))}

          <button
            onClick={() => setPage(page + 1)}
            className="cursor-pointer border-para rounded-[8px] border px-2 py-1 disabled:cursor-auto"
            disabled={page === animalsData?.[0]?.totalPages}
          >
            <Image src={rightClick} alt="left" className="w-[8px] h-auto" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AllAnimals;
