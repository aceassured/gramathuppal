'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
// import Sidebar from '@/components/layout/SideBar';
import { UserContextProvider } from './Context';
import SideBar from '@/components/layout/SideBar';
import { ToastContainer } from 'react-toastify';

type Props = {
  children: React.ReactNode;
};

const ClientLayout = ({ children }: Props) => {
  const [isShow, setIsShow] = useState(false);
  const pathname = usePathname();

  // Routes that should hide navbar + sidebar
  const noLayoutRoutes = [
    '/login',
    '/forgot-password',
    '/forgot-password/verify-otp',
    '/forgot-password/verify-otp/set-new-password',
  ];

  const hideLayout = noLayoutRoutes.includes(pathname);

  if (hideLayout) {
    return (
      <div className="min-h-screen bg-[#F6F6F6]">
        <UserContextProvider>{children}</UserContextProvider>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Sticky Navbar */}
      <div className="sticky top-0 z-40 bg-white">
        <Navbar isShow={isShow} setIsShow={setIsShow} />
      </div>

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar: Desktop */}
        <div className="w-[280px] sticky top-[100px] h-screen hidden lg:block overflow-auto bg-white">
          <SideBar setIsShow={setIsShow} />
        </div>

        {/* Sidebar: Mobile Drawer */}
        {/* <div
          className={`fixed top-0 left-0 h-full w-[75%] max-w-[320px] z-40 bg-[#F6F6F6] shadow-md transition-transform duration-500 ease-in-out transform ${
            isShow ? 'translate-x-0' : '-translate-x-full'
          } lg:hidden`}
        >
          <SideBar />
        </div> */}

        {/* Page Content */}
        <div className="flex-1 pl-4 pr-4 lg:pr-[34px] py-[29px] overflow-y-auto bg-[#F6F6F6]">
          <UserContextProvider>{children}</UserContextProvider>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default ClientLayout;

