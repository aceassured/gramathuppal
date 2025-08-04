import Image from "next/image";
import { FC } from "react";
import Skeleton from "react-loading-skeleton";
import increase from "@/assets/increase.svg";
import decrese from "@/assets/decrese.svg";
import nextIcon from "@/assets/next-green.svg";

interface DashboardCardProps {
  number?: string;
  percentage?: string;
  status?: string;
  title?: string;
  des?: string;
  loading?: boolean;
  route?: string;
}

const DashboardCard: FC<DashboardCardProps> = ({
  number,
  percentage,
  status,
  title,
  des,
  route,
  loading = false,
}) => {
  const statusColor =
    status === "increase" ? "#39823E" : status === "decrese" ? "#D64545" : "";
  const statusIcon = status === "increase" ? increase : decrese;

  const formatNumberShort = (number: any) => {
    const n = Math.round(Number(number ?? 0));
    if (n >= 1_000_000_000) return (n / 1_000_000_000).toFixed(1) + "B";
    if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
    if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
    return n.toString();
  };

  const handleClick = () => {
    if (route) {
      window.location.href = route;
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`w-full ssm:w-[48%] sm:w-[45%] md:w-[30%] lg:w-[270px] h-auto xll:h-[241px] bg-[#F7FAF7] rounded-[12px] px-5 py-6 flex flex-col justify-end shadow-sm transition-shadow duration-300 ${
        route ? "cursor-pointer hover:shadow-md" : ""
      }`}
    >
      <div className="flex items-center gap-2 flex-nowrap md:flex-wrap lg:flex-nowrap xl:flex-nowrap">
        <h1
          className="inline-flex items-center gap-1 text-[32px] sm:text-[38px] md:text-[42px] lg:text-[46px] font-medium text-[#4A4A4A] font-inter"
          title={
            !loading &&
            title === "Total Milk" &&
            Number.isFinite(Number(number ?? "0"))
              ? `${parseFloat(number ?? "0").toFixed(0)} L`
              : undefined
          }
        >
          {loading ? (
            <Skeleton width={80} height={40} />
          ) : Number.isFinite(Number(number ?? "0")) ? (
            title === "Total Milk" ? (
              <>
                <span>{formatNumberShort(number)}</span>
                <span className="text-[0.9em]">L</span>
              </>
            ) : parseFloat(number ?? "0") % 1 === 0 ? (
              parseInt(number ?? "0").toString()
            ) : (
              parseFloat(number ?? "0").toFixed(0)
            )
          ) : (
            "0"
          )}
        </h1>

        {!loading && statusColor && (
          <span className="flex items-center text-[14px] sm:text-[16px] font-normal gap-1">
            <Image
              src={statusIcon}
              className="w-4 h-4 sm:w-5 sm:h-5"
              alt="icon"
            />
            <p style={{ color: statusColor }}>{percentage}</p>
          </span>
        )}
      </div>

      <span className="flex items-center gap-2 mt-2 text-base font-semibold text-primary sm:text-lg font-dmsans">
        <span>{loading ? <Skeleton width={120} /> : title}</span>
        {route && (
          <span>
            {loading ? (
              <Skeleton width={20} />
            ) : (
              <Image
                src={nextIcon}
                className="w-4 h-4 sm:w-5 sm:h-5"
                alt="icon"
              />
            )}
          </span>
        )}
      </span>
      <span className="text-xs font-normal text-gray-400 sm:text-xs font-inter">
        {loading ? <Skeleton width={210} /> : des}
      </span>
    </div>
  );
};

export default DashboardCard;
