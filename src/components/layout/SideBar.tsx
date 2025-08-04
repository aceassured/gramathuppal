"use client";

import React, { useState } from "react";
import dashboardHomeIcon from "@/assets/dashboardHomeIcon.png";
import home from "@/assets/home.png";
import animalManagementIcon from "@/assets/animalManagementIcon.png";
import animalManagementIconColor from "@/assets/animalManagementIcon-color.png";
import milkProduction from "@/assets/milkProduction.svg";
import milkProductionColor from "@/assets/milkProduction-color.svg";
import doctorCheckUps from "@/assets/doctorCheckUps.png";
import doctorCheckUpsColor from "@/assets/doctorCheckUps-color.svg";
import settings from "@/assets/settings.png";
import settingsColor from "@/assets/settings-color.svg";
import logout from "@/assets/logout.png";
import feedManagement from "@/assets/feedMangement.png";
import feedManagementColor from "@/assets/feedMangement-color.svg";
import Image from "next/image";
import Link from "next/link";
import dropDown from "@/assets/drop-down.png";
import updown from "@/assets/sidebar-updown.png";
import employeeColor from "@/assets/employee-color.svg";
import employee from "@/assets/employee.svg";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";
import { useContextData } from "@/app/Context";
import axiosInstance from "@/app/common/axiosInstance";

const SideBar = ({ setIsShow }: { setIsShow: (value: boolean) => void }) => {
  const { user, setUser }: any = useContextData();

  const pathName = usePathname();
  const router = useRouter();

  const isActive = (path: string) => pathName.startsWith(path);
  const API_URI = process.env.NEXT_PUBLIC_BACKEND_API_URI;
  const pathname = usePathname();

  const isFeedSubRoute =
    pathname.startsWith("/cattle-feed-management") ||
    pathname.startsWith("/feed-stock-management");
  const isHealthSubRoute =
    pathname.startsWith("/health-management/cattle-vaccine-management") ||
    pathname.startsWith("/health-management/cattle-checkups");
  const [feedDrop, setFeedDrop] = useState(isFeedSubRoute);
  const [healthDrop, setHealthDrop] = useState(isHealthSubRoute);

  const logoutFunction = async () => {
    try {
      // Always remove tokens first to ensure logout is enforced client-side
      localStorage.removeItem("user_token");
      localStorage.removeItem("userDetails");
      setUser({});

      // Then inform server about logout
      const response = await axiosInstance.delete("/api/auth/logout");

      toast.success(response?.data?.message || "Logged out successfully");
    } catch (error: any) {
      const errorMsg = error?.response?.data?.message || "Logout failed";
      toast.error(errorMsg);
    } finally {
      // Always redirect to login regardless of success/failure
      router.replace("/login");
    }
  };

  return (
    <div className="flex flex-col pl-[20px] lg:pl-[34px] pr-[19px] py-[35px] bg-[#F6F6F6] justify-between h-[90vh]">
      <div className="flex flex-col font-medium gap-9">
        <Link
          href="/dashboard"
          className="flex items-center gap-2"
          onClick={() => setIsShow(false)}
        >
          <Image
            src={isActive("/dashboard") ? home : dashboardHomeIcon}
            alt="homeIcon"
            width={24}
            className="h-auto"
          />
          <p
            className={`text-sm font-dmSans ${
              isActive("/dashboard") ? "text-primary" : "text-heading"
            }`}
          >
            Dashboard
          </p>
        </Link>

        <Link
          href="/cattle-management"
          className="flex items-center gap-2"
          onClick={() => setIsShow(false)}
        >
          <Image
            src={
              isActive("/cattle-management")
                ? animalManagementIconColor
                : animalManagementIcon
            }
            alt="animalManagementIcon"
            width={24}
            className="h-auto"
          />
          <p
            className={`text-sm font-dmSans ${
              isActive("/cattle-management") ? "text-primary" : "text-heading"
            }`}
          >
            Cattle Management
          </p>
        </Link>

        <Link
          href="/milk-production"
          className="flex items-center gap-2"
          onClick={() => setIsShow(false)}
        >
          <Image
            src={
              isActive("/milk-production")
                ? milkProductionColor
                : milkProduction
            }
            width={24}
            alt="milkProduction"
            className={`h-auto`}
          />
          <p
            className={`text-sm font-dmSans ${
              isActive("/milk-production") ? "text-primary" : "text-heading"
            }`}
          >
            Milk Production
          </p>
        </Link>

        {/* Feed Management */}
        <div
          className="flex items-center justify-between gap-10 cursor-pointer"
          onClick={() => setHealthDrop(!healthDrop)}
        >
          <div className="flex items-center gap-2">
            <Image
              src={
                pathName.startsWith("/health-management")
                  ? doctorCheckUpsColor
                  : doctorCheckUps
              }
              alt="doctorCheckUpsIcon"
              width={22}
              className="h-auto"
            />
            <p
              className={`text-sm font-dmSans text-heading ${
                pathName.startsWith("/health-management")
                  ? "text-primary"
                  : "text-heading"
              }`}
            >
              Health Management
            </p>
          </div>
          <div>
            <Image
              src={healthDrop ? updown : dropDown}
              alt="drop-down"
              width={18}
              className="h-auto cursor-pointer"
              onClick={() => setHealthDrop(!healthDrop)}
            />
          </div>
        </div>

        {healthDrop && (
          <>
            <Link
              href="/health-management/cattle-checkups"
              className="flex items-center justify-between gap-10"
              onClick={() => setIsShow(false)}
            >
              <p
                className={`text-sm font-dmSans pl-8 ${
                  isActive("/health-management/cattle-checkups")
                    ? "text-primary"
                    : "text-heading"
                }`}
              >
                Cattle Chekups
              </p>
            </Link>
            <Link
              href="/health-management/cattle-vaccine-management"
              className="flex items-center justify-between gap-10"
              onClick={() => setIsShow(false)}
            >
              <p
                className={`text-sm font-dmSans pl-8 ${
                  isActive("/health-management/cattle-vaccine-management")
                    ? "text-primary"
                    : "text-heading"
                }`}
              >
                Cattle Vaccine Management
              </p>
            </Link>
          </>
        )}

        {/* Health Management */}
        <div
          className="flex items-center justify-between gap-8 cursor-pointer"
          onClick={() => setFeedDrop(!feedDrop)}
        >
          <div className="flex items-center gap-2">
            <Image
              src={
                pathName.startsWith("/cattle-feed-management") ||
                pathName.startsWith("/feed-stock-management")
                  ? feedManagementColor
                  : feedManagement
              }
              alt="doctorCheckUpsIcon"
              width={24}
              className="h-auto"
            />
            <p
              className={`text-sm font-dmSans text-heading ${
                pathName.startsWith("/cattle-feed-management") ||
                pathName.startsWith("/feed-stock-management")
                  ? "text-primary"
                  : "text-heading"
              }`}
            >
              Feed Management
            </p>
          </div>
          <div className="cursor-pointer">
            <Image
              src={feedDrop ? updown : dropDown}
              alt="drop-down"
              width={18}
              className="h-auto"
              onClick={() => setFeedDrop(!feedDrop)}
            />
          </div>
        </div>

        {feedDrop && (
          <>
            <Link
              href="/cattle-feed-management"
              className="flex items-center justify-between gap-10"
              onClick={() => setIsShow(false)}
            >
              <p
                className={`text-sm font-dmSans pl-8 ${
                  isActive("/cattle-feed-management")
                    ? "text-primary"
                    : "text-heading"
                }`}
              >
                Cattle Feed Management
              </p>
            </Link>
            <Link
              href="/feed-stock-management"
              className="flex items-center justify-between gap-10"
              onClick={() => setIsShow(false)}
            >
              <p
                className={`text-sm font-dmSans pl-8 ${
                  isActive("/feed-stock-management")
                    ? "text-primary"
                    : "text-heading"
                }`}
              >
                Feed Stock Management
              </p>
            </Link>
          </>
        )}

        <Link
          href="/employee-management"
          className="flex items-center gap-2"
          onClick={() => setIsShow(false)}
        >
          <Image
            src={isActive("/employee-management") ? employeeColor : employee}
            width={24}
            alt="employeeManagement"
            className={`h-auto`}
          />
          <p
            className={`text-sm font-dmSans ${
              isActive("/employee-management") ? "text-primary" : "text-heading"
            }`}
          >
            Employee Management
          </p>
        </Link>
      </div>

      <div className="mb-6">
        <Link href="/settings/user-role-management" className="flex gap-2">
          {/* <Image src={settings} alt="settings" width={24} className="h-auto" /> */}
          <Image
            src={
              isActive("/settings/user-role-management")
                ? settingsColor
                : settings
            }
            alt="settings"
            width={22}
            className="h-auto"
          />
          {/* <p className="text-sm font-dmSans text-heading">Settings</p> */}
          <p
            className={`text-sm font-dmSans ${
              isActive("/settings/user-role-management")
                ? "text-primary"
                : "text-heading"
            }`}
          >
            Settings
          </p>
        </Link>
        <div
          className="flex gap-2 mt-6 cursor-pointer"
          data-testid="logout"
          onClick={logoutFunction}
        >
          <Image src={logout} alt="settings" width={24} className="h-auto" />
          <p className="text-sm font-dmSans text-heading">Logout</p>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
