// "use client";
// import Image from "next/image";
// import loginBackground from "@/assets/login-background.jpg";
// import logo from "@/assets/logo-white.svg";
// import image1 from "@/assets/login-image1.png";
// import image2 from "@/assets/login-image2.png";
// import image3 from "@/assets/login-image3.png";
// import image4 from "@/assets/login-image4.png";
// import { useEffect, useState } from "react";

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const data = [
//     {
//       id: 1,
//       title: "Cattle Health Monitoring",
//       image: image1,
//     },
//     {
//       id: 2,
//       title: "Milk Production Insights",
//       image: image2,
//     },
//     {
//       id: 3,
//       title: "Feed Stock Control",
//       image: image3,
//     },
//     {
//       id: 4,
//       title: "Complete Dashboard View",
//       image: image4,
//     },
//   ];

//   const [index, setIndex] = useState(0);

//   // Auto cycle every 4 seconds
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setIndex((prev) => (prev + 1) % data.length);
//     }, 4000);
//     return () => clearInterval(interval);
//   }, []);

//   const selected = data[index];

//   return (
//     <div
//       className="flex items-center h-screen"
//       style={{
//         backgroundImage: `url(${loginBackground.src})`,
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//       }}
//     >
//       {/* Left Section */}
//       <div className="w-[65%] p-[34px] h-full md:block login-image">
//         <div className="flex w-full h-full overflow-hidden border">
//           {/* Text & Selectors */}
//           <div className="w-1/3 max-w-[406px] h-full flex flex-col gap-[47px] px-[42px] py-[54px]">
//             <div className="flex flex-col gap-2.5">
//               <p className="text-[#A9E15E] font-dmSans font-semibold text-[24px]">
//                 Smart Farm Management Made Simple
//               </p>
//               <p className="text-white font-inter font-normal text-[16px]">
//                 Track, manage, and optimize your cattle operations — all in one place.
//               </p>
//             </div>

//             <div>
//               {data.map((item, i) => (
//                 <div
//                   key={item.id}
//                   className={`flex items-center gap-4 px-5 py-4 mt-4 rounded-[12px] transition-all duration-500 cursor-default ${
//                     index === i ? "bg-[#A9E15E]" : "bg-transparent"
//                   }`}
//                 >
//                   <p
//                     className={`font-inter font-medium text-[16px] transition-colors duration-500 ${
//                       index === i ? "text-black" : "text-white"
//                     }`}
//                   >
//                     {item.title}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Image Area */}
//           <div className="relative w-2/3 h-full overflow-hidden">
//             {data.map((item, i) => (
//               <Image
//                 key={item.id}
//                 src={item.image}
//                 alt={item.title}
//                 className={`absolute inset-0 object-cover w-full h-full transition-opacity duration-1000 ${
//                   index === i ? "opacity-100 z-10" : "opacity-0 z-0"
//                 }`}
//               />
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Right Section */}
//       <div className="w-[35%]">
//         <div className="m-auto ssm:w-[406px] w-[90%] h-[543px]">
//           <div className="flex justify-center">
//             <Image
//               src={logo}
//               alt="logo"
//               className="w-[232px] h-[58px] mb-6"
//               priority
//             />
//           </div>
//           {children}
//         </div>
//       </div>
//     </div>
//   );
// }
import type { Metadata } from "next";
import Image from "next/image";
import logo from "@/assets/logo-white.svg";
import loginBackground from "@/assets/login-background.jpg";
import { ReactNode } from "react";
import SlideShow from "./components/SLideShow";

export const metadata: Metadata = {
  title: "Gramathupaal",
  description: "Designed to handle all the records for Buffalo, Goat, Cow Records",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className="flex flex-col items-center w-full h-screen md:flex-row md:items-stretch"
      style={{
        backgroundImage: `url(${loginBackground.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Left Slide (Only visible on md and above) */}
      <div className="hidden lg:block lg:w-[60%] xl:w-[65%] lg:p-4 xl:p-[34px] h-full">
        <SlideShow />
      </div>

      {/* Right Section (Form area) */}
      <div className="w-full lg:w-[40%] lg:p-4 xl:w-[35%] flex items-center justify-center">
        <div className="w-full ssm:max-w-[406px] px-4 md:px-0 h-auto md:h-[543px]">
          <div className="flex justify-center mb-6 xs:mt-4 md:mt-0">
            <Image
              src={logo}
              alt="logo"
              className="w-[180px] md:w-[232px] h-auto"
              priority
            />
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
