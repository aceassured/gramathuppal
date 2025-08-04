"use client";

import Image from "next/image";
import ImageSlider from "./ImageSlider";
import averageMilk from "@/assets/averageg-milk.png";
import lastVaccination from "@/assets/last-vaccination.png";
import feedDetails from "@/assets/feed-details.png";
import pregencies from "@/assets/pregencies.png";
import greaterthan from "@/assets/greaterthen.png";
import { format, parseISO } from "date-fns";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const LeftSide = ({
  cattleDetails,
  onOpenFeed,
  onOpenClafHistory,
  onOpenMilkHistory,
  onOpenVaccinationHistory,
  loading,
}: {
  cattleDetails: any;
  onOpenFeed: () => void;
  onOpenClafHistory: () => void;
  onOpenMilkHistory: () => void;
  onOpenVaccinationHistory: () => void;
  loading: boolean;
}) => {
  // Safely build images array
  const images: string[] = [];
  if (!loading) {
    const image1 = cattleDetails?.cattleDetails?.image1;
    const image2 = cattleDetails?.cattleDetails?.image2;
    if (image1) images.push(image1);
    if (image2) images.push(image2);
  }

  return (
    <div className="w-full xs:max-w-full xxs:max-w-full ssm:max-w-full sm:max-w-full xs:flex-col md:flex-row xl:flex-col xl:w-4/12 xl:max-w-[418px]
    mx-auto xl:mx-0 flex gap-[20px]">
      {/* Top image slider or skeleton */}
        {loading ? (
          <Skeleton height={280} borderRadius={10} />
        ) : images.length > 0 && (
          <div className="h-[200px] md:w-1/2 xl:w-full xs:h-[220px] w-full xxs:h-[240px] ssm:h-[250px] sm:h-[260px] md:h-[300px] lg:h-[260px] llg:h-[274px] xl:h-[274px]">
            <ImageSlider images={images} />
          </div>
        )
        }

      <div className="grid grid-cols-1 xxs:grid-cols-2 xs:mt-8 xxs:mt-3 ssm:mt-4 sm:mt-0 gap-x-[15px] gap-y-[15px] xs:gap-x-[18px] xs:gap-y-[18px] ssm:gap-x-[20px] ssm:gap-y-[20px] 
          sm:gap-x-[25px] sm:gap-y-[20px] md:gap-x-[20px] md:gap-y-[20px] lg:gap-x-[16px] lg:gap-y-[16px] llg:gap-x-[16px] llg:gap-y-[16px] xl:gap-x-[30px] xl:gap-y-[20px]">
        {/* Card 1 - Average Milk */}
        <div className="flex-1 px-3 xs:px-4 bg-[#F6F6F6] flex flex-col justify-between py-4 xs:py-5 h-[120px] xs:h-[130px] xxs:h-[135px] ssm:h-[140px] sm:h-[146px]
             md:h-[140px] lg:h-[130px] llg:h-[130px] xl:h-[146px] transition rounded-lg">
          <Image src={averageMilk} alt="average-milk" className="w-[24px] h-auto" />
          <div className="flex items-center gap-1 mt-2">
            {loading ? (
              <Skeleton width={100} height={24} />
            ) : (
              <h1 className="font-dmSans text-[#4A4A4A] text-[20px] font-semibold">
                {cattleDetails?.overallAverageMilk?.toString()?.slice(0, 5) || 0} litres
              </h1>
            )}
          </div>
          <p
            className="flex items-center gap-1 text-sm font-medium cursor-pointer text-primary"
            onClick={onOpenMilkHistory}
          >
            Average Milk
            <Image src={greaterthan} alt="right" className="w-[18px] h-auto" />
          </p>
        </div>

        {/* Card 2 - Last Vaccination */}
        <div className="flex-1 px-3 xs:px-4 bg-[#F6F6F6] flex flex-col justify-between py-4 xs:py-5 h-[120px] xs:h-[130px] xxs:h-[135px] ssm:h-[140px] 
            sm:h-[146px] md:h-[140px] lg:h-[130px] llg:h-[130px] xl:h-[146px] transition rounded-lg">
          <Image src={lastVaccination} alt="last-vaccination" className="w-[24px] h-auto" />
          {loading ? (
            <Skeleton width={140} height={24} className="mt-2" />
          ) : (
            <h1 className="font-semibold font-dmSans text-[#4A4A4A] text-[20px] mt-2">
              {cattleDetails?.lastVaccination
                ? format(parseISO(cattleDetails?.lastVaccination), "MMM dd, yyyy")
                : "N/A"}
            </h1>
          )}
          <p
            className="flex items-center gap-1 text-sm xxs:text-xs ssm:text-sm font-medium cursor-pointer text-primary"
            onClick={onOpenVaccinationHistory}
          >
            Last Vaccination
            <Image src={greaterthan} alt="right" className="w-[18px] h-auto" />
          </p>
        </div>

        {/* Card 3 - Feed Details */}
        <div  className="flex-1 px-3 xs:px-4 bg-[#F6F6F6] flex flex-col justify-between py-4 xs:py-5 h-[120px] xs:h-[130px] xxs:h-[135px] ssm:h-[140px] 
            sm:h-[146px] md:h-[140px] lg:h-[130px] llg:h-[130px] xl:h-[146px] transition rounded-lg">
          <Image src={feedDetails} alt="feed-details" className="w-[24px] h-auto" />
          {loading ? (
            <Skeleton width={100} height={24} className="mt-2" />
          ) : (
            <h1 className="font-semibold font-dmSans text-[#4A4A4A] text-[20px] mt-2">
              {cattleDetails?.averageFeed?.toString()?.slice(0, 5) || 0} kg/Day
            </h1>
          )}
          <p
            className="flex items-center gap-1 text-sm font-medium cursor-pointer text-primary"
            onClick={onOpenFeed}
          >
            Feed Details
            <Image src={greaterthan} alt="right" className="w-[18px] h-auto" />
          </p>
        </div>

        {/* Card 4 - Pregnancies */}
        <div className="flex-1 px-3 xs:px-4 bg-[#F6F6F6] flex flex-col justify-between py-4 xs:py-5 h-[120px] xs:h-[130px] xxs:h-[135px] ssm:h-[140px] 
            sm:h-[146px] md:h-[140px] lg:h-[130px] llg:h-[130px] xl:h-[146px] transition rounded-lg">
          <Image src={pregencies} alt="pregnancies" className="w-[24px] h-auto" />
          {loading ? (
            <Skeleton width={40} height={24} className="mt-2" />
          ) : (
            <h1 className="font-semibold font-dmSans text-[#4A4A4A] text-[20px] mt-2">
              {cattleDetails?.calfCount ?? 0}
            </h1>
          )}
          <p
            className="flex items-center gap-1 text-sm xxs:text-xs ssm:text-sm font-medium cursor-pointer text-primary"
            onClick={onOpenClafHistory}
          >
            Total Pregnancies
            <Image src={greaterthan} alt="right" className="w-[18px] h-auto" />
          </p>
        </div>
      </div>
    </div>
  );
};

export default LeftSide;
