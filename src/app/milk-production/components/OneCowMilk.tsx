import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

interface OneCowMilkProps {
  data: {
    number: string;
    title: string;
    des: string;
    percentage: string;
    status: string;
  }[];
  loading: boolean;
}

const OneCowMilk: React.FC<OneCowMilkProps> = ({ data, loading }) => {
  return (
    <div className="w-full xl:w-5/12 xl:max-w-[576px] min-h-[423px] ssm:max-h-[423px] flex flex-col gap-[25px] bg-[#F7FAF7] rounded-[12px] p-4 sm:p-8">
      {/* Header */}
      <div>
        <h1 className="text-lg font-semibold text-primary sm:text-xl font-dmsans">
          {loading ? <Skeleton width={160} /> : "One Cow Milk"}
        </h1>
        <span className="text-[#A4A4A4] font-inter font-medium text-xs">
          {loading ? <Skeleton width={250} /> : "Compare milk yield by species at a glance."}
        </span>
      </div>

      {/* Cards */}
      <div className="flex xs:flex-col ssm:flex-row gap-[16px]">
        {[0, 1].map((i) => (
          <div
            key={i}
            className="bg-white h-[286px] flex flex-col justify-between xs:w-full ssm:w-[248px] rounded-[12px] px-[33px] py-[30px]"
          >
            {/* Badge */}
            <div className="flex items-center justify-end">
              <div className="flex items-center justify-center h-[42px] w-[42px] bg-primary rounded-[12px]">
                <p className="text-white font-dmSans font-semibold text-[20px]">
                  {i === 0 ? "A1" : "A2"}
                </p>
              </div>
            </div>

            {/* Data */}
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-[32px] sm:text-[38px] md:text-[42px] lg:text-[46px] font-medium text-[#4A4A4A] font-inter">
                  {loading
                    ? <Skeleton width={80} height={46} />
                    : Number(data[i]?.number).toFixed(0) + "L"}
                </h1>
              </div>
              <span className="block mt-2 text-base font-semibold text-primary sm:text-lg font-dmsans">
                {loading ? <Skeleton width={100} /> : i === 0 ? "A1 Cow Milk" : "A2 Cow Milk"}
              </span>
              <span className="text-xs font-normal text-gray-400 font-inter">
                {loading ? <Skeleton width={140} /> : data[i]?.des}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OneCowMilk;
