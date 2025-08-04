"use client";
import deleteIcon from "@/assets/deleteImg.png";
import Image from "next/image";
import cross from '@/assets/animal-detail-cross.png'
import tick from '@/assets/animal-detail-tick.png'

const PopupModal = ({
  onClose,
  onConfirm,
  data
}: {
  onClose: () => void;
  onConfirm: () => void;
  data:string
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm">
      <div className="relative w-full max-w-xl max-h-full">
        <div className="relative px-5 py-5 bg-white shadow-md rounded-2xl">

          {/* Modal content */}
          <div className="p-4 text-center md:p-5">
            <div className="flex justify-center">
              <Image
                src={deleteIcon}
                alt="deleteIcon"
                className="w-[144px] h-auto"
              />
            </div>
            <h3 className="font-dmSans font-semibold text-primary text-[20px] mt-4">Delete {data} Record</h3>
            <h3 className="text-[16px] font-medium text-heading mt-4">
            You're about to delete the record of {data}. This action is permanent and cannot be undone.
            </h3>

            {/* Responsive buttons */}
            <div className="flex flex-col gap-3 xxs:flex-row xxs:justify-center mt-4">
            <button
                onClick={onClose}
                type="button"
                className="py-2.5 pr-[24px] pl-[14px] text-sm font-medium text-white border rounded-lg bg-heading flex gap-2 items-center justify-center"
              >
                <Image src={cross} alt="cross" className="w-[20px] h-auto"/>
                Cancel
              </button>
              <button
                onClick={onConfirm}
                type="button"
                className="text-white bg-[#39823E] font-medium rounded-lg text-sm py-2.5 pr-[24px] pl-[14px] text-center flex gap-2 items-center justify-center"
              >
                <Image src={tick} alt="right" className="w-[20px] h-auto"/>
                Delete {data}
              </button>
              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PopupModal;
