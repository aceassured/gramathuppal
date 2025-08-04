import Skeleton from "react-loading-skeleton";
import Select from "react-select";

interface FeedStockProps {
  selectedDays: string;
  handleChange: (value: string) => void;
  progress: number;
  data: {
    id: number;
    name: string;
    quantity: string;
    unit: string;
  }[];
  loading: boolean;
}

const filterOptions = [
  { label: "Week", value: "Week" },
  { label: "Month", value: "Month" },
  { label: "Quarter", value: "Quarter" },
  { label: "Year", value: "Year" },
];

const customStyles = {
  control: (base: any) => ({
    ...base,
    backgroundColor: "transparent",
    border: "1px solid #d1d5db",
    borderRadius: "0.375rem",
    padding: "4px 4px", // Tighter padding
    fontSize: "12px",
    boxShadow: "none",
    cursor: "pointer",
    minHeight: "30px",
    height: "32px", // Reduced height
    // width: "100px", // Reduced width
    display: "flex",
    alignItems: "center",
    "&:hover": {
      border: "1px solid #d1d5db",
    },
  }),
  valueContainer: (base: any) => ({
    ...base,
    padding: "0px 4px", // Remove extra padding inside input
  }),
  indicatorsContainer: (base: any) => ({
    ...base,
    padding: "0px 4px", // Tighter space around the arrow
  }),
  dropdownIndicator: (base: any) => ({
    ...base,
    padding: "0px", // Remove padding around arrow icon
    color: "#4B5563", // Optional: subtle gray
  }),
  option: (base: any, state: any) => ({
    ...base,
    backgroundColor: state.isSelected
      ? "#2563eb"
      : state.isFocused
      ? "#e0e7ff"
      : "white",
    color: state.isSelected ? "#F5F5F5" : "#1f2937",
    fontSize: "12px",
    padding: "4px 8px",
    lineHeight: "1.1",
  }),
  placeholder: (base: any) => ({
    ...base,
    color: "#A4A4A4",
    fontSize: "12px",
  }),
  singleValue: (base: any) => ({
    ...base,
    fontSize: "12px",
    color: "#1f2937",
  }),
  input: (base: any) => ({
    ...base,
    fontSize: "12px",
    padding: 0, // Removes unwanted spacing
    margin: 0,
  }),
  indicatorSeparator: () => ({
    display: "none",
  }),
  menu: (base: any) => ({
    ...base,
    zIndex: 50,
    maxHeight: "140px",
    width: "120px", // Set dropdown width
    overflowY: "auto",
  }),
};

const FeedStock = ({
  selectedDays,
  handleChange,
  progress,
  data,
  loading,
}: FeedStockProps) => {
  return (
    <div className="w-full xl:w-5/12 min-h-[465px] bg-[#F7FAF7] rounded-[12px] p-4 sm:p-6">
      <div className="flex flex-col items-start justify-between gap-2 mb-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-lg font-semibold text-green-800 sm:text-xl font-dmsans">
            {loading ? <Skeleton width={120} /> : "Feed Stock"}
          </h1>
          <span className="text-[#A4A4A4] font-inter font-medium text-xs">
            {loading ? (
              <Skeleton width={200} />
            ) : (
              "Compare milk yield by species at a glance."
            )}
          </span>
        </div>
        {loading ? (
          <Skeleton width={140} height={35} borderRadius={8} />
        ) : (
          <div className=" w-[120px]">

          <Select
            value={filterOptions.find((opt) => opt.value === selectedDays)}
            onChange={(selectedOption) =>
              handleChange(selectedOption?.value || "Week")
            }
            isSearchable={false}
            options={filterOptions}
            styles={customStyles}
            classNamePrefix="react-select"
            />
            </div>
        )}
      </div>

      {loading ? (
        Array.from({ length: 3 }).map((_, idx) => (
          <div key={idx} className="space-y-2 mb-7">
            <Skeleton width={180} height={16} />
            <Skeleton height={5} />
          </div>
        ))
      ) : data.length === 0 ? (
        <p className="text-sm text-gray-400">No feed records available.</p>
      ) : (
        <div className="max-h-[400px] overflow-y-auto">
          {data.map((item) => (
            <div key={item.id} className="space-y-2 mb-7">
              <div className="flex items-center justify-between text-sm font-medium font-dmsans">
                <span>{item.name}</span>
                <span>
                  {item.quantity} {item.unit}
                </span>
              </div>
              <div className="w-full bg-[#F4F4F5] rounded-full h-[5px]">
                <div
                  className="bg-[#39823E] h-[5px] rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${Math.min(Number(item.quantity), 100)}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FeedStock;
