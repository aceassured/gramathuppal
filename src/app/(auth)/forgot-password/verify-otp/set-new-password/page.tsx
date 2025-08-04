"use client";

import React, { useState, useRef, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import Image from "next/image";
import { useParams } from "next/navigation";
import leftArrow from "@/assets/leftArrow.png";
import eyeOpen from "@/assets/eye-open.svg";
import eyeClose from "@/assets/eye-close.png";
import { useRouter } from "next/navigation";
import BlockNavigation from "@/app/common/NavigationBlocking";
import { Modal } from "flowbite";
import { useContextData } from "@/app/Context";
import { validateNewAndConfirmPassword } from "@/utils/validation";
import axiosInstance from "@/app/common/axiosInstance";

const NewPasswordPage = () => {
  const API_URI = process.env.NEXT_PUBLIC_BACKEND_API_URI;
  const [newPasswordShow, setNewPasswordShow] = useState(false);
  const [confirmPasswordShow, setConfirmPasswordShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  //For modal
  const modalRef = useRef<HTMLDivElement | null>(null);
  const modalInstance = useRef<Modal | null>(null);

  const { email } = useContextData() as any;

  if (!email) {
    router.push("/forgot-password");
  }

  const [data, setData] = useState({
    password: "",
    confirmPassword: "",
  });

  const changeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const submitHandler = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const { password, confirmPassword } = data;
    const passwordValidationError = validateNewAndConfirmPassword(
      password,
      confirmPassword
    );
    if (passwordValidationError) {
      toast.error(passwordValidationError);
      setLoading(false);
      return;
    }

    axiosInstance
      .put(`/api/user/reset-password`, { email, password })
      .then((res) => {
        toast.success(res?.data?.message || "Password updated successfully!");
        setLoading(false);
        setTimeout(() => {
          router.push("/login");
        }, 1000);
      })
      .catch((err) => {
        toast.error(err?.response?.data?.message || "Something went wrong!"),
          setLoading(false);
      });
  };

  // Tailwind modal
  useEffect(() => {
    if (modalRef.current) {
      modalInstance.current = new Modal(modalRef.current);
    }
    return () => {
      modalInstance.current?.hide(); // Clean up modal on unmount
    };
  }, []);

  const openModal = () => {
    modalInstance.current?.show();
  };

  const closeModal = () => {
    modalInstance.current?.hide();
  };

  return (
    <>
      <BlockNavigation />
      <div className="flex flex-col gap-y-6">
        <div>
          <h1 className="text-[24px] font-[600] text-white text-center my-3">
            Set a New Password
          </h1>
          <p className="text-white text-center text-[16px]">
            Create a strong password for your account.
          </p>
        </div>

        <form className="flex flex-col gap-6 my-4" onSubmit={submitHandler}>
          <div>
            <label htmlFor="password" className="text-[#4B5563] text-[16px]">
              New Password
            </label>

            <div className="relative mt-1">
              <input
                type={newPasswordShow ? "text" : "password"}
                id="password"
                className="bg-white rounded-[10px] w-full py-[18px] px-4 outline-none text-[16px] placeholder:text-[#D1D5DB] border-none"
                placeholder="Enter New Password"
                required
                name="password"
                value={data.password}
                onChange={changeHandler}
                onKeyDown={(e) => {
                  if (e.key === " ") {
                    e.preventDefault(); // block spacebar
                  }
                }}
              />

              <Image
                src={newPasswordShow ? eyeOpen : eyeClose}
                alt="eye"
                className="w-[22px] absolute top-5 end-4 cursor-pointer opacity-60"
                onClick={() => setNewPasswordShow(!newPasswordShow)}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="text-[#4B5563] text-[16px]"
            >
              Confirm Password
            </label>

            <div className="relative mt-1">
              <input
                type={confirmPasswordShow ? "text" : "password"}
                id="confirmPassword"
                className="bg-white rounded-[10px] w-full py-[18px] px-4 outline-none text-[16px] placeholder:text-[#D1D5DB] border-none"
                placeholder="Enter New Password"
                required
                name="confirmPassword"
                value={data.confirmPassword}
                onChange={changeHandler}
                onKeyDown={(e) => {
                  if (e.key === " ") {
                    e.preventDefault(); // block spacebar
                  }
                }}
              />

              <Image
                src={confirmPasswordShow ? eyeOpen : eyeClose}
                alt="eye"
                className="w-[22px] absolute top-5 end-4 cursor-pointer h-auto opacity-60"
                onClick={() => setConfirmPasswordShow(!confirmPasswordShow)}
              />
            </div>
          </div>
          <button disabled={loading} className="w-full py-[18px] mt-2 text-sm text-white rounded-[10px] bg-grey-btn">
            {loading ? "Resetting..." : "Reset Password"}
          </button>
        </form>
        <div className="flex justify-between">
          <div
            className="flex items-center gap-1 cursor-pointer"
            onClick={openModal}
          >
            <Image
              src={leftArrow}
              alt="leftArrow"
              width={24}
              className="h-[24px] w-auto"
            />
            <p className="text-sm text-neutral-600">Go back</p>
          </div>
          <div>
            <p
              className="text-sm text-green-400 underline cursor-pointer"
              onClick={() => router.push("/")}
            >
              Login
            </p>
          </div>
        </div>
      </div>
      <div
        ref={modalRef}
        id="popup-modal"
        tabIndex={-1}
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/10 backdrop-blur-md"
      >
        <div className="relative w-full max-w-md p-4">
          <div className="relative bg-white rounded-lg shadow-lg">
            {/* Close Button */}
            <button
              type="button"
              className="absolute flex items-center justify-center w-8 h-8 text-sm text-gray-400 rounded-lg top-3 right-3 hover:bg-gray-200 hover:text-gray-900"
              onClick={closeModal}
            >
              <svg
                className="w-3 h-3"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 14"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                />
              </svg>
              <span className="sr-only">Close modal</span>
            </button>

            {/* Modal Content */}
            <div className="p-5 text-center">
              <svg
                className="w-12 h-12 mx-auto mb-4 text-gray-400"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 20 20"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 11V6m0 8h.01M19 10a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>
              <h3 className="mb-5 text-lg font-medium text-gray-700">
                Are you sure you want to go back?
              </h3>
              <div className="flex justify-center gap-3">
                <button
                  type="button"
                  className="text-white bg-primary hover:bg-primary/90 font-medium rounded-lg text-sm px-5 py-2.5"
                  onClick={() => router.push("/forgot-password")}
                >
                  Yes, I'm sure
                </button>
                <button
                  type="button"
                  className="text-gray-700 bg-white border border-gray-300 hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 font-medium rounded-lg text-sm px-5 py-2.5"
                  onClick={closeModal}
                >
                  No, cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ToastContainer />
    </>
  );
};

export default NewPasswordPage;

{
  /* <div className="flex h-[100vh] items-center md:gap-4">
      <div className="flex-1 hidden md:block">
        <Image
          src={loginSideImg}
          alt="loginLogo"
          className="h-[100vh] object-cover w-auto"
        />
      </div>
      <div className="flex-1 sm:p-0 xm:p-4 md:pr-4">
        <div className="w-[406px] m-auto">
          <div className="flex justify-center">
            <Image src={logo} alt="logo" className="w-[232px] h-[58px]" />
          </div>
          
        </div>
      </div>
    </div> */
}
