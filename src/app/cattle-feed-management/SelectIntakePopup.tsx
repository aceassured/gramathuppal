import Image from "next/image";
import tick from "@/assets/animal-detail-tick.png";
import feed from "@/assets/feed.svg";
import water from "@/assets/water.svg";
import close from "@/assets/cross-dark.png";

interface SelectIntakePopupProps {
  onClose: () => void;
  intakeType: string;
  onChange: (intakeType: string) => void;
  nextWater: () => void;
}

const SelectIntakePopup: React.FC<SelectIntakePopupProps> = ({
  onClose,
  intakeType,
  onChange,
  nextWater,
}) => {
  const isSelected = (type: string) => intakeType === type;
  const handleSubmit = () => {
    if (intakeType) {
      nextWater();
      onClose();
    }
  };
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center px-4 bg-black/30 backdrop-blur-sm">
      <div className="bg-white rounded-[24px] flex flex-col gap-6 w-full max-w-[560px] px-6 sm:px-10 py-10 sm:py-12 relative shadow-lg">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute text-gray-400 right-6 top-6 sm:right-10 sm:top-10 hover:text-gray-600"
        >
          <Image src={close} alt="close" width={24} height={24} />
        </button>

        {/* Title */}
        <h2 className="text-lg sm:text-xl font-semibold text-[#1A1A1A]">
          Select Intake Type
        </h2>

        {/* Options */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-stretch sm:justify-between sm:gap-6">
          {/* Feed Option */}
          <div
            onClick={() => onChange("Feed")}
            className={`w-full sm:w-1/2 px-5 flex flex-col justify-between py-6 h-[180px] transition cursor-pointer rounded-lg
      ${
        isSelected("Feed")
          ? "border border-[#39823E] bg-[#ECF3EC]"
          : "bg-[#F5F5F5]"
      }`}
          >
            <Image src={feed} alt="feed icon" width={28} height={28} />
            <div>
              <p
                className={`mb-1 text-base font-medium ${
                  isSelected("Feed") ? "text-[#39823E]" : "text-gray-800"
                }`}
              >
                Feed
              </p>
              <p className="text-sm text-gray-600">
                Useful for tracking nutrition and feed planning.
              </p>
            </div>
          </div>

          {/* Water Option */}
          <div
            onClick={() => onChange("Water")}
            className={`w-full sm:w-1/2 px-5 flex flex-col justify-between py-6 h-[180px] transition cursor-pointer rounded-lg
      ${
        isSelected("Water")
          ? "border border-[#39823E] bg-[#ECF3EC]"
          : "bg-[#F5F5F5]"
      }`}
          >
            <Image src={water} alt="water icon" width={28} height={28} />
            <div>
              <p
                className={`mb-1 text-base font-medium ${
                  isSelected("Water") ? "text-[#39823E]" : "text-gray-800"
                }`}
              >
                Water
              </p>
              <p className="text-sm text-gray-600">
                Helps monitor water availability.
              </p>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            onClick={handleSubmit}
            className="bg-[#39823E] gap-2 flex items-center border text-white text-sm px-4 py-3 rounded-lg hover:bg-[#2F6F34] font-medium"
          >
            <Image src={tick} alt="check" width={20} height={20} />
            <span>Select Intake</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SelectIntakePopup;
