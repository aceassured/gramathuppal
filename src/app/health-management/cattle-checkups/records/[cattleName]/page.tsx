// 'use client';

// import axios from 'axios';
// import { useParams } from 'next/navigation';
// import React, { useEffect, useState } from 'react';
// import DetailClient from './DetailClient';
// import { format } from 'date-fns';

// // Interfaces...
// export interface FeedRecord {
//   id: number;
//   date: string;
//   cattleName: string;
//   createdAt: string;
//   updatedAt: string;
//   description: string;
//   prescription: string;
//   doctorName: string;
//   doctorPhone: string;
// }

// export interface SpecificCattleDetails {
//   image1: string;
//   image2: string;
//   cattleName: string;
//   type: string;
//   checkupCount: number;
//   lastCheckupDate: string;
//   active: boolean;
//   allChecupRecords: FeedRecord[];
// }

// export interface ApiResponse {
//   message: string;
//   checkupDetails: SpecificCattleDetails;
// }

// export interface DateFilteredResponse {
//   message: string;
//   filteredRecords: FeedRecord[];
// }

// type RangeType = {
//   startDate: Date | undefined;
//   endDate: Date | undefined;
//   key: string;
// };

// const CattleFeedPage = () => {
//   const params = useParams();
//   const { cattleName } = params;
//   const API_URI = process.env.NEXT_PUBLIC_BACKEND_API_URI;

//   const [cattleDetails, setCattleDetails] = useState<ApiResponse | null>(null);
//   const [filteredRecords, setFilteredRecords] = useState<FeedRecord[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);

//   const [selectedRange, setSelectedRange] = useState<RangeType[]>([
//     {
//       startDate: new Date(),
//       endDate: new Date(),
//       key: 'selection',
//     },
//   ]);

//   const handleDateRangeChange = (value: RangeType[]) => {
//     setSelectedRange(value);
//   };

//   const fetchSpecificCattleDetails = async () => {
//     try {
//       const res = await axios.get(`${API_URI}/api/dashboard/doctor/checkup/specific-animal-records/${cattleName}`, {
//         withCredentials: true,
//       });
//       setCattleDetails(res.data);
//     } catch (err: any) {
//       console.error('Error fetching cattle details:', err);
//       setError(err.response?.data?.message || 'Failed to fetch cattle details');
//     }
//   };

//   const fetchDateFilteredCheckups = async () => {
//     try {
//       const fromDate = selectedRange[0]?.startDate
//         ? format(selectedRange[0].startDate, 'yyyy-MM-dd')
//         : '';
//       const toDate = selectedRange[0]?.endDate
//         ? format(selectedRange[0].endDate, 'yyyy-MM-dd')
//         : '';

//       const res = await axios.get(
//         `${API_URI}/api/dashboard/doctor/checkup/date-specific-checkup-records/${cattleName}?fromDate=${fromDate}&toDate=${toDate}`,
//         { withCredentials: true }
//       );

//       setFilteredRecords(res.data.allRecords);
//     } catch (err: any) {
//       console.error('Error fetching date filtered checkups:', err);
//       setError(err.response?.data?.message || 'Failed to fetch filtered checkups');
//     }
//   };

//   const fetchAll = async () => {
//     setLoading(true);
//     setError(null);
//     await Promise.all([fetchSpecificCattleDetails(), fetchDateFilteredCheckups()]);
//     setLoading(false);
//   };

//   useEffect(() => {
//     fetchAll();
//   }, [selectedRange]);

//   if (loading) {
//     return (
//       <div className="container px-4 py-8 mx-auto">
//         <div className="flex justify-center items-center min-h-[400px]">
//           <div className="w-12 h-12 border-b-2 border-blue-600 rounded-full animate-spin"></div>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="container px-4 py-8 mx-auto">
//         <div className="px-4 py-3 text-red-700 bg-red-100 border border-red-400 rounded">
//           <strong className="font-bold">Error: </strong>
//           <span className="block sm:inline">{error}</span>
//         </div>
//       </div>
//     );
//   }

//   if (!cattleDetails) {
//     return (
//       <div className="container px-4 py-8 mx-auto">
//         <div className="text-center text-gray-500">No cattle details found.</div>
//       </div>
//     );
//   }

//   return (
//     <DetailClient
//       data={cattleDetails}
//       selectedDate={selectedRange}
//       setSelectedDate={handleDateRangeChange}
//       filteredRecords={filteredRecords}
//       refreshData={fetchAll}
//     />
//   );
// };

// export default CattleFeedPage;


'use client';

import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import DetailClient from './DetailClient';
import { format } from 'date-fns';
import Skeleton from 'react-loading-skeleton';
import axiosInstance from '@/app/common/axiosInstance';

// Interfaces...
export interface FeedRecord {
  id: number;
  date: string;
  cattleName: string;
  createdAt: string;
  updatedAt: string;
  description: string;
  prescription: string;
  doctorName: string;
  doctorPhone: string;
}

export interface SpecificCattleDetails {
  image1: string;
  image2: string;
  cattleName: string;
  type: string;
  checkupCount: number;
  lastCheckupDate: string;
  active: boolean;
  allChecupRecords: FeedRecord[];
}

export interface ApiResponse {
  message: string;
  checkupDetails: SpecificCattleDetails;
}

export interface DateFilteredResponse {
  message: string;
  filteredRecords: FeedRecord[];
}

type RangeType = {
  startDate: Date | undefined;
  endDate: Date | undefined;
  key: string;
};

const CattleFeedPage = () => {
  const params = useParams();
  const { cattleName } = params as { cattleName: string };
  const API_URI = process.env.NEXT_PUBLIC_BACKEND_API_URI;

  const [cattleDetails, setCattleDetails] = useState<ApiResponse | null>(null);
  const [filteredRecords, setFilteredRecords] = useState<FeedRecord[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [skeletonCattleLoader, setSkeletonCattleLoader] = useState(true);
  const [skeletonCheckupLoader, setSkeletonCheckupLoader] = useState(true);

  const [selectedRange, setSelectedRange] = useState<RangeType[]>([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: 'selection',
    },
  ]);

  const handleDateRangeChange = (value: RangeType[]) => {
    setSelectedRange(value);
  };

  const fetchSpecificCattleDetails = async () => {
    try {
      setSkeletonCattleLoader(true);
      const res = await axiosInstance.get(`/api/dashboard/doctor/checkup/specific-animal-records/${cattleName}`);
      setCattleDetails(res.data);
    } catch (err: any) {
      console.error('Error fetching cattle details:', err);
      setError(err.response?.data?.message || 'Failed to fetch cattle details');
    } finally {
      setSkeletonCattleLoader(false);
    }
  };

  const fetchDateFilteredCheckups = async () => {
    try {
      setSkeletonCheckupLoader(true);

      const fromDate = selectedRange[0]?.startDate
        ? format(selectedRange[0].startDate, 'yyyy-MM-dd')
        : '';
      const toDate = selectedRange[0]?.endDate
        ? format(selectedRange[0].endDate, 'yyyy-MM-dd')
        : '';

      const res = await axiosInstance.get(
        `/api/dashboard/doctor/checkup/date-specific-checkup-records/${cattleName}?fromDate=${fromDate}&toDate=${toDate}`
      );

      setFilteredRecords(res.data.allRecords);
    } catch (err: any) {
      console.error('Error fetching date filtered checkups:', err);
      setError(err.response?.data?.message || 'Failed to fetch filtered checkups');
    } finally {
      setSkeletonCheckupLoader(false);
    }
  };

  const fetchAll = async () => {
    setError(null);
    await Promise.all([fetchSpecificCattleDetails(), fetchDateFilteredCheckups()]);
  };

  useEffect(() => {
    fetchAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedRange]);
if (loading || !cattleDetails) {
  return (
    <div className="bg-white rounded-[20px] px-4 sm:px-6 md:px-8 lg:px-10 llg:px-[44px] py-6 sm:py-8 md:py-10 lg:py-12 llg:py-[38px] flex flex-col gap-[49px]">
      {/* Header Skeleton */}
      <div className="flex flex-col w-full gap-4 llg:flex-row llg:items-end llg:justify-between">
        {/* Title + Breadcrumb */}
        <div className="flex flex-col gap-1 sm:gap-2 w-full max-w-[80%]">
          <Skeleton height={28} width="60%" />
          <Skeleton height={20} width="30%" />
        </div>

        {/* Add Button */}
        <div className="flex flex-col w-full gap-3 xxs:flex-row xxs:w-auto">
          <Skeleton height={47} width={200} borderRadius={8} />
        </div>
      </div>

      {/* Content Skeleton */}
      <div className="flex flex-col gap-8 xl:flex-row xl:gap-[60px]">
        {/* Left Side */}
        <div className="w-full xl:w-4/12 max-w-full xl:max-w-[418px] flex flex-col gap-[20px]">
          {/* Image */}
          <Skeleton height={274} borderRadius={16} />

          {/* Cards */}
          <div className="grid grid-cols-2 gap-x-[20px] gap-y-[20px] sm:gap-x-[30px]">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-[146px] rounded-lg bg-[#F6F6F6] px-4 py-5 flex flex-col justify-between">
                <Skeleton circle height={24} width={24} />
                <div>
                  <Skeleton height={20} width="60%" />
                  <Skeleton height={16} width="40%" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side */}
        <div className="w-full h-auto xl:w-8/12">
          {/* Heading + Date Filter */}
          <div className="flex flex-col gap-4 llg:flex-row llg:justify-between llg:items-end">
            <div className="w-full max-w-[60%]">
              <Skeleton height={24} width="50%" />
              <Skeleton height={20} width="80%" className="mt-2" />
            </div>
            <div className="w-40">
              <Skeleton height={44} />
            </div>
          </div>

          <hr className="my-6" />

          {/* Table Skeleton */}
          <div className="h-full overflow-auto min-w-[750px] max-h-[600px] space-y-6">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="grid grid-cols-1 xs:grid-cols-[2fr_3fr_5fr_1fr] gap-4"
              >
                <Skeleton height={20} />
                <Skeleton height={20} />
                <Skeleton height={20} />
                <Skeleton height={20} width={20} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

  if (error) {
    return (
      <div className="container px-4 py-8 mx-auto">
        <div className="px-4 py-3 text-red-700 bg-red-100 border border-red-400 rounded">
          <strong className="font-bold">Error: </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      </div>
    );
  }

  return (
    <DetailClient
      data={cattleDetails}
      selectedDate={selectedRange}
      setSelectedDate={handleDateRangeChange}
      filteredRecords={filteredRecords}
      refreshData={fetchAll}
    />
  );
};

export default CattleFeedPage;
