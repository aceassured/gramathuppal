"use client";
import Image from "next/image";
import image1 from "@/assets/login-image1.png";
import image2 from "@/assets/login-image2.png";
import image3 from "@/assets/login-image3.png";
import image4 from "@/assets/login-image4.png";
import { useEffect, useState } from "react";

const data = [
  {
    id: 1,
    title: "Cattle Health Monitoring",
    description:
      "Track vaccinations, checkups, and medical history to ensure timely care.",
    image: image1,
  },
  {
    id: 2,
    title: "Milk Production Insights",
    description:
      "View daily milk records, fat content, and trends accross all animals.",
    image: image2,
  },
  {
    id: 3,
    title: "Feed Stock Control",
    description:
      "Manage feed inventory with units, stock updates, and consumption logs.",
    image: image3,
  },
  {
    id: 4,
    title: "Complete Dashboard View",
    description:
      "Get a real-time overview of cattle, feed, and milk production- all in one screen.",
    image: image4,
  },
];

export default function SlideShow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(true);
      setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % data.length);
        setFade(false);
      }, 100);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col w-full h-full overflow-hidden lg:flex-row">
      {/* Left Panel */}
      <div className="w-full lg:w-1/3 rounded-none md:rounded-l-[24px] backdrop-blur-xl bg-black/15 h-[50vh] md:h-full flex flex-col lg:gap-[18px] lgg:gap-[24px] xll:gap-[47px] lg:px-6  xll:px-[42px] lg:py-8 xll:py-[54px] max-w-full md:max-w-[406px]">
        <div className="flex flex-col gap-2.5">
          <p className="text-[#A9E15E] font-dmSans font-semibold lg:text-[16px] lgg:text-[18px] xll:text-[24px] leading-tight">
            Smart Farm Management Made Simple
          </p>
          <p className="text-white font-inter font-normal lg:text-[10px] lgg:text-[12px] xll:text-[16px]">
            Track, manage, and optimize your cattle operations — all in one
            place.
          </p>
        </div>

        <div>
          {data.map((item, i) => (
            <div
              key={item.id}
              className={`flex items-center lg:gap-2 xl:gap-4 lg:px-2 xl:px-5 lg:py-2 xl:py-4 mt-2 rounded-[12px] transition-all duration-1000 ${
                i === activeIndex ? "bg-[#A9E15E]" : "bg-transparent"
              }`}
            >
              <p
                className={`font-inter font-medium lg:text-[10px] lgg:text-[12px] xll:text-[16px] transition-all duration-500 ${
                  i === activeIndex ? "text-black" : "text-white"
                }`}
              >
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel */}
      <div className="relative w-full md:w-2/3 h-[50vh] md:h-full overflow-hidden">
        {/* Text Overlay */}
        <div className="absolute lg:top-[40px] lgg:top-[60px] xll:top-[80px] lg:left-[30px] lgg:left-[60px] xll:left-[80px] flex flex-col gap-2 z-10 max-w-[90%] md:max-w-[400px]">
          <p className="text-primary lg:text-[16px] lgg:text-[18px] xll:text-[26px] font-semibold">
            {data[activeIndex].title}
          </p>
          <p className="text-black lg:text-[12px] lgg:text-[14px] xll:text-[16px] font-normal">
            {data[activeIndex].description}
          </p>
        </div>

        {/* Image */}
        <Image
          src={data[activeIndex].image}
          alt={data[activeIndex].title}
          className="object-cover rounded-none md:rounded-r-[24px] w-full h-full absolute transition-opacity duration-700 opacity-100"
          key={data[activeIndex].id}
        />
      </div>
    </div>
  );
}
