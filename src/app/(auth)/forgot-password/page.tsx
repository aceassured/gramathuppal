"use client";

import React, { useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import Image from "next/image";
import userIcon from "@/assets/userIcon.png";
import lefrArrow from "@/assets/leftArrow.png";
import { useRouter } from "next/navigation";
import BlockNavigation from "../../common/NavigationBlocking";
import { useContextData } from "@/app/Context";
import { validateEmail } from "@/utils/validation";

const ForgotPage = () => {
  const API_URI = process.env.NEXT_PUBLIC_BACKEND_API_URI;

  const { setEmail: setEmailValue } = useContextData() as any;

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const submitHandler = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const emailError = validateEmail(email);
    if (emailError) {
      toast.error(emailError);
      return;
    }
    if (loading) {
      return;
    }
    setLoading(true);
    axios
      .post(`${API_URI}/api/user/send-otp`, { email })
      .then((res) => {
        toast.success(res?.data?.message);
        setEmailValue(email);
        setTimeout(() => {
          router.push(`/forgot-password/verify-otp`);
        }, 2000);
      })
      .catch((err) => toast.error(err?.response?.data?.message))
      .finally(() => setLoading(false));
  };

  return (
    <>
      <BlockNavigation />
      <div className="flex flex-col gap-y-6">
        <div>
          <h1 className="text-[24px] font-[600] text-white text-center my-3">
            Forgot Password?
          </h1>
          <p className="text-white max-w-sm mx-auto text-center text-[16px]">
            Enter your registered email, and we’ll send you a reset link to
            create a new password.
          </p>
        </div>
        <div>
          <form
            className="flex flex-col justify-between gap-y-24"
            onSubmit={submitHandler}
          >
            <div>
              <label
                htmlFor="email"
                className="text-neutral-600 
                            text-[16px] font-[400]"
              >
                Email ID
              </label>

              <div className="relative mt-2">
                <input
                  type="email"
                  id="email"
                  className="bg-white rounded-[10px] w-full py-[18px] px-4 outline-none text-[16px] border-none placeholder:text-[#D1D5DB]"
                  placeholder="Enter your Email ID"
                  required
                  value={email}
                  onKeyDown={(e) => {
                  if (e.key === " ") {
                    e.preventDefault();
                  }
                }}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <Image
                  src={userIcon}
                  alt="userIcon"
                  className="absolute w-6 top-5 end-4"
                />
              </div>
            </div>

            <div>
              <button
                className="w-full py-[18px] text-sm text-white rounded-[10px] bg-grey-btn"
                type="submit"
                disabled={loading}
              >
                {loading ? "Sending OTP..." : "Send OTP"}
              </button>
              <div className="mt-8">
                <div
                  className="flex items-center gap-1 cursor-pointer"
                  onClick={() => router.push("/login")}
                >
                  <Image
                    src={lefrArrow}
                    alt="leftArrow"
                    className="h-[24px] w-[24px]"
                  />
                  <p className="text-sm text-neutral-600">Go back</p>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
      <ToastContainer />
    </>
  );
};

export default ForgotPage;
