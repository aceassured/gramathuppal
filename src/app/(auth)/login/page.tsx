"use client";

import React, { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import userIcon from "@/assets/userIcon.png";
import eyeOpen from "@/assets/eye-open.svg";
import eyeClose from "@/assets/eye-close.png";
import Image from "next/image";
import { useRouter } from "next/navigation";
import BlockNavigation from "../../common/NavigationBlocking";
import { validateEmail, validatePassword } from "@/utils/validation";
import axiosInstance from "@/app/common/axiosInstance";

const LoginPage = () => {
  const API_URI = process.env.NEXT_PUBLIC_BACKEND_API_URI;
  const [isShow, setIsShow] = useState(false);

  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [data, setData] = useState({
    email: "",
    password: "",
  });


  useEffect(() => {
  const token = localStorage.getItem("user_token");
  const userDetails = localStorage.getItem("userDetails");

  if (token && userDetails) {
    router.replace("/dashboard");
  }
}, []);

 const changeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
  const { name, value } = e.target;

  setData((prev) => ({
    ...prev,
    [name]: name === "email" ? value.trimStart() : value,
  }));
};

  const submitHandler = (e: React.FormEvent<HTMLFormElement>) => {
    const { email, password } = data;
    e.preventDefault();
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);

    if (emailError) {
      toast.error(emailError);
      return;
    }
    if (passwordError) {
      toast.error(passwordError);
      return;
    }
    if (loading) return;

    setLoading(true);
    axiosInstance
      .post(
        `/api/auth/login`,
        { email, password },
      )
      .then((res) => {
        console.log("login response:",res?.data);
        localStorage.setItem('userDetails',JSON.stringify(res?.data?.userDetails))
        localStorage.setItem('user_token',res?.data?.token)
        toast.success("Login successfull");
        setTimeout(() => {
          router.push("/dashboard");
        }, 1000);
        setData({ email: "", password: "" });
      })
      .catch((err) => toast.error(err?.response?.data?.message))
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <>
      <ToastContainer />
      <BlockNavigation />
      <div className="relative flex flex-col gap-y-6">
        <div>
          <h1 className="text-[24px] font-[600] text-white text-center my-3 font-inter">
            Login
          </h1>
          <p className="text-white max-w-xs mx-auto text-center text-[16px]">
            Please log in to your existing account or register for a new one.
          </p>
        </div>
        <form className="flex flex-col gap-6 my-4" onSubmit={submitHandler}>
          <div>
            <label htmlFor="email" className="text-[#4B5563] text-[16px]">
              Email ID
            </label>
            <div className="relative mt-2">
              <input
                type="email"
                id="email"
                placeholder="Enter your Email ID"
                required
                name="email"
                value={data.email}
                onChange={changeHandler}
                onKeyDown={(e) => {
                  if (e.key === " ") {
                    e.preventDefault(); // block spacebar
                  }
                }}
                className="bg-white rounded-[10px] w-full py-[18px] px-4 outline-none text-[16px] placeholder:text-[#D1D5DB] border-none"
              />
              <Image
                src={userIcon}
                alt="userIcon"
                className="absolute w-6 h-auto top-5 end-4"
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="text-[#4B5563] text-[16px]">
              Password
            </label>
            <div className="relative mt-2">
              <input
                type={isShow ? "text" : "password"}
                id="password"
                className="bg-white rounded-[10px] w-full py-[18px] px-4 outline-none text-[16px] placeholder:text-[#D1D5DB] border-none"
                placeholder="Enter your Password"
                required
                name="password"
                value={data.password}
                onChange={changeHandler}
                onKeyDown={(e)=>{
                  if (e.key === " ") {
                    e.preventDefault();
                  }
                }}
              />
              <Image
                src={isShow ? eyeOpen : eyeClose}
                alt="eye"
                className="w-[22px] opacity-60 absolute top-5 end-4 cursor-pointer h-auto"
                onClick={() => setIsShow(!isShow)}
              />
            </div>
            <p
              className="mt-2 text-sm cursor-pointer text-[#5D5D5D] text-end"
              onClick={() => router.replace("/forgot-password")}
            >
              Forgot Password
            </p>
          </div>

          <button
            className="w-full py-[18px] text-sm text-white rounded-[10px] bg-grey-btn"
            type="submit"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </>
  );
};

export default LoginPage;
