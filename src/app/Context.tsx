"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import axiosInstance from "./common/axiosInstance";

type UserContextType = {
  user: any;
  email: string;
  setUser: (user: any) => void;
  setEmail: (email: string) => void;
};


const UserContext = createContext<UserContextType>({
  user: null,
  email: '',
  setUser: () => {},
  setEmail: () => {},
});

export const UserContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const router = useRouter();
  const pathName = usePathname();
  const [user, setUser] = useState({});
  const [email, setEmail] = useState("");
  // const [showAlert, setShowAlert] = useState(false);

  const excludePaths = [
    "/login",
    "/forgot-password",
    "/forgot-password/verify-otp",
    "/reset-password",
  ];

  const handleTokenMissing = () => {
    if (!excludePaths.includes(pathName)) {
      // setShowAlert(true);
      // setTimeout(() => {
        // setShowAlert(false);
        router.replace("/login");
      // }, 2000);
    }
  };

  const fetchUser = () => {
    const token = localStorage.getItem("user_token");
    if (!token) {
      handleTokenMissing();
      return;
    }

    axiosInstance
      .get("/api/auth/refresh-token")
      .then((res) => {
        setUser(res.data.user);
        // setShowAlert(false);
        const newToken = res?.data?.token;
        localStorage.setItem("user_token", newToken);
        axiosInstance.defaults.headers.common[
          "Authorization"
        ] = `Bearer ${newToken}`;
      })
      .catch((err) => {
        if (err?.response?.status === 401) {
          localStorage.removeItem("user_token");
          handleTokenMissing();
        }
      });
  };

  useEffect(() => {
    fetchUser();
  }, []);

  // Token check every 5 minutes
  useEffect(() => {
    const intervalId = setInterval(() => {
      axiosInstance.get("/api/user/profile").catch((err) => {
        if (err?.response?.status === 401) {
          localStorage.removeItem("user_token");
          handleTokenMissing();
        }
      });
    }, 5 * 60 * 1000); // every 5 minutes

    return () => clearInterval(intervalId);
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser, email, setEmail }}>
      {children}
    </UserContext.Provider>
  );
};

export const useContextData = () => {
  return useContext(UserContext);
};
