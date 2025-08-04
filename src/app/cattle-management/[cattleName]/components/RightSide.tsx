import lowerExceptFirst from "@/app/common/lowerExceptFirst";
import RemoveUnderScore from "@/components/RemoveUnderScore";
import { format, parseISO } from "date-fns";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const RightSide = ({ cattleDetails, loading }: any) => {
  const skeletonText = <Skeleton width={100} height={24} />;
  const skeletonSmall = <Skeleton width={80} height={20} />;

  const getSplit = (val?: string) => {
    if (!val || !val.includes("_")) return ["", ""];
    return val.split("_");
  };

  const [fatherFirst, fatherLast] = getSplit(cattleDetails?.fatherInsemination);
  const [parentFirst, parentLast] = getSplit(cattleDetails?.parent);

  return (
    <div className="flex flex-col gap-y-10">
      {/* Cattle Info */}
      <div className="mt-2">
        <h1 className="text-primary text-[20px] font-dmSans font-[600]">Cattle Information</h1>
        <p className="text-sm xxs:text-[16px] text-para">Basic and Breeding Info of This Cattle</p>

        <div className="grid mt-6 xl:flex xl:justify-between gap-y-4 gap-x-6 llg:gap-x-20 ssm:grid-cols-3 lg:gap-6 xxs:grid-cols-2">
          <div>
            <h3 className="text-[16px] font-medium">Cattle ID</h3>
            <p className="text-[20px] font-medium">
              {loading ? skeletonText : `#${cattleDetails?.cattleName || "-"}`}
            </p>
          </div>
          <div>
            <h3 className="text-[16px] font-medium">Status</h3>
            {loading ? (
              <Skeleton width={90} height={28} />
            ) : (
              <p
                className={`text-[14px] rounded-md ${
                  cattleDetails?.healthStatus === "HEALTHY"
                    ? "bg-primary text-white"
                    : "bg-[#FBC02D] text-black"
                } px-3 py-1 w-fit`}
              >
                {lowerExceptFirst(cattleDetails?.healthStatus || "")}
              </p>
            )}
          </div>
          <div>
            <h3 className="text-[16px] font-medium">Cattle Type</h3>
            <p className="text-[20px] font-medium">
              {loading ? skeletonText : lowerExceptFirst(cattleDetails?.type || "")}
            </p>
          </div>
          <div>
            <h3 className="text-[16px] font-medium">Cattle Weight</h3>
            <p className="text-[20px] font-medium">
              {loading ? skeletonText : `${cattleDetails?.weight ?? "-"} Kg`}
            </p>
          </div>
          <div>
            <h3 className="text-[16px] font-medium">SNF%</h3>
            <p className="text-[20px] font-medium">
              {loading ? skeletonText : `${cattleDetails?.snf ?? "-"}%`}
            </p>
          </div>
        </div>
      </div>

      <hr className="border border-para opacity-20" />

      {/* Breeding Info */}
      <div>
        <h1 className="text-primary text-[20px] font-[600]">Breeding Info</h1>
        <p className="text-para text-[13px] xxs:text-[16px]">Related to cattle’s family or insemination</p>
        <div className="mt-6 llg:flex xl:gap-[100px] llg:gap-[30px] grid grid-cols-1 lg:grid-cols-2 sm:grid-cols-3 ssm:grid-cols-2 gap-x-3 gap-y-4">
          <div>
            <h3 className="text-[16px] font-medium">Father Insemination</h3>
            <p className="text-[20px] font-medium">
              {/* {loading ? skeletonText : `${lowerExceptFirst(fatherFirst)} ${lowerExceptFirst(fatherLast)}`} */}
              {loading ? skeletonText : `${RemoveUnderScore(cattleDetails?.fatherInsemination)}`}
            </p>
          </div>
          <div>
            <h3 className="text-[16px] font-medium">Parent</h3>
            <p className="text-[20px] font-medium">
              {/* {loading ? skeletonText : `${lowerExceptFirst(parentFirst)} ${lowerExceptFirst(parentLast)}`} */}
              {loading ? skeletonText : `${RemoveUnderScore(cattleDetails?.parent)}`}
            </p>
          </div>
          <div>
            <h3 className="text-[16px] font-medium">Breed</h3>
            <p className="text-[20px] font-medium">{loading ? skeletonText : `${RemoveUnderScore(cattleDetails?.breed)}`}</p>
          </div>
        </div>
      </div>

      <hr className="border border-para opacity-20" />

      {/* Dates and Purchase Info */}
      <div className="flex flex-col gap-4 xl:flex-row xl:gap-x-20">
        <div>
          <h1 className="text-primary text-[20px] font-[600]">Dates</h1>
          <p className="text-para text-[13px] xxs:text-[16px]">Helps with tracking age and farm history</p>
          <div className="flex gap-6 mt-6 sm:gap-20">
            <div>
              <h3 className="text-[16px] font-medium">Birth Date</h3>
              <p className="text-[20px] font-medium">
                {loading
                  ? skeletonText
                  : cattleDetails?.birthDate
                  ? format(parseISO(cattleDetails.birthDate), "MMM dd, yyyy")
                  : "-"}
              </p>
            </div>
            <div>
              <h3 className="text-[16px] font-medium">Farm Entry Date</h3>
              <p className="text-[20px] font-medium">
                {loading
                  ? skeletonText
                  : cattleDetails?.farmEntryDate
                  ? format(parseISO(cattleDetails.farmEntryDate), "MMM dd, yyyy")
                  : "-"}
              </p>
            </div>
          </div>
        </div>

        <div>
          <h1 className="text-primary text-[20px] font-[600]">Purchase Info</h1>
          <p className="text-para text-[13px] xxs:text-[16px]">Financial tracking for this cattle</p>
          <div className="flex gap-6 mt-6 sm:gap-20">
            <div>
              <h3 className="text-[16px] font-medium">Purchase Amount</h3>
              <p className="text-[20px] font-medium">
                {loading ? skeletonText : cattleDetails?.purchaseAmount ?? "-"}
              </p>
            </div>
            <div>
              <h3 className="text-[16px] font-medium">Vendor Name</h3>
              <p className="text-[20px] font-medium">
                {loading ? skeletonText : cattleDetails?.vendorName ?? "-"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightSide;
