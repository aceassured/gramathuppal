"use client";

import Image from "next/image";
import plus from "@/assets/plus.png";
import cross from "@/assets/cross-dark.png";
import lowerExceptFirst from "@/app/common/lowerExceptFirst";
import { format, parseISO } from "date-fns";

const ClafHistory = ({
  onCloseFeed,
  cattleName,
  onOpenClafPopup,
  data
}: {
  onCloseFeed: () => void;
  cattleName: any;
  onOpenClafPopup: () => void;
  data:any
}) => {

  return (
    <>
      <div className="my-8">
        <div className="flex items-start justify-between mx-8">
          <div className="flex items-end gap-6 feed-and-calf-options">
            <div>
              <h1 className="font-dmSans text-[20px] font-[600] text-heading">
                Calf Information
              </h1>
              <p className="text-[14px] sm:text-[16px] text-para">
                Details of calves born to this cattle
              </p>
            </div>
            <div
              className="bg-primary text-white px-3 py-2 text-[14px] flex gap-2 rounded-md items-center cursor-pointer"
              onClick={onOpenClafPopup}
            >
              <Image src={plus} alt="plus" className="w-[18px] h-auto" />
              <p>Add New Calf</p>
            </div>
          </div>
          <div className="mt-1 cursor-pointer" onClick={onCloseFeed}>
            <Image src={cross} alt="cross" className="w-[21px] h-auto" />
          </div>
        </div>

        {/* table data */}
        <div className="mt-6 overflow-x-auto">
          <div className="min-w-[800px] w-full">
            <div className="grid grid-cols-[1.5fr_1.5fr_2fr_2fr_1.5fr] gap-0 my-3 mx-8">
              <p className="font-dmSans text-[16px] text-primary font-[600] truncate" title="Calf ID">
                Calf ID
              </p>
              <p className="font-dmSans text-[16px] text-primary font-[600] truncate" title="Gender">
                Gender
              </p>
              <p className="font-dmSans text-[16px] text-primary font-[600] truncate" title="Birth Date">
                Birth Date
              </p>
              <p className="font-dmSans text-[16px] text-primary font-[600] truncate" title="Current Status">
                Current Status
              </p>
              <p className="font-dmSans text-[16px] text-primary font-[600] truncate" title="Weight at Birth">
                Weight at Birth
              </p>
            </div>
            <hr className="border rounded-lg border-para opacity-20" />

            {/* dynamic table row data */}
            <div className="max-h-[280px] overflow-y-auto">
              {data?.length > 0 &&
                data.map((eachReocrd: any) => {
                  return (
                    <div key={eachReocrd.id}>
                      <div className="grid grid-cols-[1.5fr_1.5fr_2fr_2fr_1.5fr] gap-0 my-3 mx-8">
                        <p className="text-para text-[16px] truncate" title={eachReocrd?.calfId}>{eachReocrd?.calfId}</p>
                        <p className="text-para text-[16px] truncate" title={lowerExceptFirst(eachReocrd?.gender)}>{lowerExceptFirst(eachReocrd?.gender)}</p>
                        <p className="text-para text-[16px] truncate" title={format(parseISO(eachReocrd?.birthDate),"dd MMM yyyy")}>{format(parseISO(eachReocrd?.birthDate),"dd MMM yyyy")}</p>
                        <p className="text-para text-[16px] truncate" title={lowerExceptFirst(eachReocrd?.healthStatus)}>{lowerExceptFirst(eachReocrd?.healthStatus)}</p>
                        <p className="text-para text-[16px] truncate" title={eachReocrd?.weight}>{eachReocrd?.weight} kg</p>
                      </div>
                      <hr className="border rounded-lg border-para opacity-20" />
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ClafHistory;
