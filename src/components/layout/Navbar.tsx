import { useEffect, useState } from "react";
import logo from "@/assets/gramathupaal-logo.png";
import userImage from "@/assets/userImage.png";
import Image from "next/image";
import menuIcon from "@/assets/menuIcon.png";
import cross from "@/assets/cross-dark.png";
import Sidebar from "./SideBar";

type NavbarProps = {
  isShow: boolean;
  setIsShow: (val: boolean) => void;
};

const Navbar = ({ isShow, setIsShow }: NavbarProps) => {
  const [userDetails, setUserDetails] = useState<{
    email: string;
    role: string;
  } | null>(null);

useEffect(() => {
  const stored = localStorage.getItem("userDetails");
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      setUserDetails(parsed);
    } catch (e) {
      console.error("Invalid userDetails in localStorage:", e);
      setUserDetails({
        email: "",
        role: "",
      }); // Fallback to avoid null references
    }
  } else {
    setUserDetails({
      email: "",
      role: "",
    });
  }
}, []);


  return (
    <>
      <div className="relative h-[100px] z-40 flex items-center justify-between px-6 lg:px-9 py-6 bg-[#FFFFFF]">
        <div className="flex items-center gap-4 cursor-pointer">
          <Image
            src={isShow ? cross : menuIcon}
            alt="menuIcon"
            className="w-[32px] h-auto cursor-pointer lg:hidden"
            onClick={() => setIsShow(!isShow)}
          />
          <Image
            src={logo}
            alt="logo"
            className="xs:w-[140px] md:w-[180px] h-auto"
            priority
          />
        </div>
        <div className="flex items-center gap-3">
          {/* <Image src={userImage} alt='user' className='w-[48px] h-[48px]' /> */}
          <div className="w-[48px] h-[48px] rounded-full bg-[#39823E] text-white flex items-center justify-center text-[20px] font-semibold uppercase">
            {userDetails?.email?.charAt(0) || "U"}
          </div>
          <div className="flex flex-col gap-[2px] xs:hidden md:block">
            <p className="text-[#4A4A4A] font-dmSans font-medium text-[16px]">
              {userDetails?.role || "User"}
            </p>
            <p className="text-[#A4A4A4] font-inter font-normal text-[12px]">
              {userDetails?.email || "user@example.com"}
            </p>
          </div>
        </div>
      </div>

      <div
        className={`fixed top-[100px] left-0 h-full w-[80%] max-w-[320px] z-40 bg-[#F6F6F6] shadow-md transition-transform duration-500 ease-in-out transform ${
          isShow ? "translate-x-0" : "-translate-x-full"
        } lg:hidden`}
      >
        <Sidebar setIsShow={setIsShow} />
      </div>
    </>
  );
};

export default Navbar;
