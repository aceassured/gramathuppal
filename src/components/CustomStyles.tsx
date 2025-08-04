export default function customStyles() {
  const customStyles = {
    control: (base: any, state: any) => ({
      ...base,
      backgroundColor: "#F5F5F5",
      border: "none", // border-none
      borderRadius: "0.375rem", // rounded-md
      paddingTop: "8px", // py-[14px]
      paddingBottom: "8px",
      paddingLeft: "8px", // px-2
      paddingRight: "8px",
      fontSize: "14px", // text-[14px]
      boxShadow: "none",
      cursor: "pointer",
      marginTop: "8px", // mt-1.5
      width: "100%", // w-full
      "&:hover": {
        border: "none",
      },
    }),
    option: (base: any, state: any) => ({
      ...base,
      backgroundColor: state.isSelected
        ? "#2563eb" // selected bg
        : state.isFocused
        ? "#e0e7ff" // focused bg
        : "white",
      color: state.isSelected ? "#F5F5F5" : "#1f2937", // selected/focused text
      fontSize: "14px",
      cursor: "pointer",
      padding: "10px 12px",
    }),
    placeholder: (base: any) => ({
      ...base,
      color: "#A4A4A4", // placeholder:text-para
      fontSize: "14px",
    }),
    singleValue: (base: any) => ({
      ...base,
      fontSize: "14px",
      color: "#1f2937",
    }),
    input: (base: any) => ({
      ...base,
      fontSize: "14px",
    }),
    indicatorSeparator: () => ({
      display: "none", // remove the separator
    }),
    menu: (base: any) => ({
      ...base,
      zIndex: 50,
    }),
  };
  return customStyles;
}