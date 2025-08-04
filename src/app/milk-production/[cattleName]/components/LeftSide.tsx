"use client";

import Image from "next/image";
import ImageSlider from "@/app/cattle-management/[cattleName]/components/ImageSlider";
import averageMilk from "@/assets/averageg-milk.png";
import lastVaccination from "@/assets/last-vaccination.png";
import feedDetails from "@/assets/feed-details.png";
import pregencies from "@/assets/pregencies.png";
import lowerExceptFirst from "@/app/common/lowerExceptFirst";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const LeftSide = ({
  cattleDetails,
  milkGrade,
  loading,
}: {
  cattleDetails: any;
  milkGrade: string;
  loading: boolean;
}) => {
  const images: string[] = [];
  if (!loading) {
    const image1 = cattleDetails?.image1;
    const image2 = cattleDetails?.image2;
    if (image1) images.push(image1);
    if (image2) images.push(image2);
  }

  return (
    <div
      className="w-full xs:max-w-full xxs:max-w-full ssm:max-w-full sm:max-w-full xs:flex-col md:flex-row xl:flex-col xl:w-4/12 xl:max-w-[418px]
         mx-auto xl:mx-0 flex gap-[20px]"
    >
      {/* Image Slider or Skeleton */}
      {loading ? (
        <Skeleton height={240} borderRadius={12} className="mb-3" />
      ) : (
        images.length > 0 && (
          <div className="h-[200px] md:w-1/2 xl:w-full xs:h-[220px] w-full xxs:h-[240px] ssm:h-[250px] sm:h-[260px] md:h-[300px] lg:h-[260px] llg:h-[274px] xl:h-[274px]">
            <ImageSlider images={images} />
          </div>
        )
      )}

      {/* Info Cards */}
      <div
        className="grid  grid-cols-2 xs:mt-8 xxs:mt-3 ssm:mt-4 sm:mt-0 gap-x-[15px] gap-y-[15px] xs:gap-x-[18px] xs:gap-y-[18px] ssm:gap-x-[20px] ssm:gap-y-[20px] 
          sm:gap-x-[25px] sm:gap-y-[20px] md:gap-x-[20px] md:gap-y-[20px] lg:gap-x-[16px] lg:gap-y-[16px] llg:gap-x-[16px] llg:gap-y-[16px] xl:gap-x-[30px] xl:gap-y-[20px]"
      >
        {/* Cattle ID */}
        <div
          className="flex-1 px-3 xs:px-4 bg-[#F6F6F6] flex flex-col justify-between py-4 xs:py-5 h-[120px] xs:h-[130px] xxs:h-[135px] ssm:h-[140px] sm:h-[146px]
             md:h-[140px] lg:h-[130px] llg:h-[130px] xl:h-[146px] transition rounded-lg"
        >
          <Image
            src={averageMilk}
            alt="animal-name"
            className="w-[24px] h-auto"
          />
          <div>
            <p className="font-dmSans font-[600] xs:text-xs xxs:text-[16px] text-heading">
              {loading ? <Skeleton width={100} /> : cattleDetails?.cattleName}
            </p>
            <p className="xxs:text-sm xs:text-xs text-para">Cattle ID</p>
          </div>
        </div>

        {/* Cattle Type */}
        <div
          className="flex-1 px-3 xs:px-4 bg-[#F6F6F6] flex flex-col justify-between py-4 xs:py-5 h-[120px] xs:h-[130px] xxs:h-[135px] ssm:h-[140px] 
            sm:h-[146px] md:h-[140px] lg:h-[130px] llg:h-[130px] xl:h-[146px] transition rounded-lg"
        >
          <Image
            src={pregencies}
            alt="animal-type"
            className="w-[24px] h-auto"
          />
          <div>
            <p className="font-dmSans font-[600] xs:text-xs xxs:text-base text-heading flex items-center gap-2">
              {loading ? (
                <Skeleton width={120} />
              ) : (
                <>
                  {lowerExceptFirst(cattleDetails?.type)}
                  <span
                    className={`py-[4px] px-[10px] ${
                      cattleDetails?.active ? "bg-primary" : "bg-para"
                    } text-white rounded-[5px] text-xs`}
                  >
                    {cattleDetails?.active ? "Active" : "Deactive"}
                  </span>
                </>
              )}
            </p>
            <p className="xs:text-xs xxs:text-sm text-para">Cattle Type</p>
          </div>
        </div>

        {/* Avg Milk Grade */}
        <div
          className="flex-1 px-3 xs:px-4 bg-[#F6F6F6] flex flex-col justify-between py-4 xs:py-5 h-[120px] xs:h-[130px] xxs:h-[135px] ssm:h-[140px] 
            sm:h-[146px] md:h-[140px] lg:h-[130px] llg:h-[130px] xl:h-[146px] transition rounded-lg"
        >
          <Image
            src={feedDetails}
            alt="average-milk"
            className="w-[24px] h-auto"
          />
          <div>
            <p className="font-dmSans font-[600] xs:text-xs xxs:text-base text-heading">
              {loading ? <Skeleton width={60} /> : milkGrade}
            </p>
            <p className="xxs:text-sm xs:text-xs text-para">Avg Milk Grade</p>
          </div>
        </div>

        {/* SNF% */}
        <div
          className="flex-1 px-3 xs:px-4 bg-[#F6F6F6] flex flex-col justify-between py-4 xs:py-5 h-[120px] xs:h-[130px] xxs:h-[135px] ssm:h-[140px] 
            sm:h-[146px] md:h-[140px] lg:h-[130px] llg:h-[130px] xl:h-[146px] transition rounded-lg"
        >
          <Image
            src={lastVaccination}
            alt="snf-value"
            className="w-[24px] h-auto"
          />
          <div>
            <p className="font-dmSans font-[600] xs:text-xs xxs:text-base text-heading">
              {loading ? <Skeleton width={50} /> : `${cattleDetails?.snf}%`}
            </p>
            <p className="xxs:text-sm xs:text-xs text-para">SNF%</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeftSide;
