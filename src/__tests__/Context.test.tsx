import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { UserContextProvider, useContextData } from "../app/Context";
import "@testing-library/jest-dom";
import { act } from "react";

// ✅ Global Mocks - Create mock functions first
const replaceMock = jest.fn();
const routerMock = {
  replace: replaceMock,
  push: jest.fn(),
  back: jest.fn(),
  forward: jest.fn(),
  refresh: jest.fn(),
  prefetch: jest.fn(),
};

jest.mock("next/navigation", () => {
  return {
    usePathname: jest.fn(() => "/dashboard"),
    useRouter: jest.fn(() => routerMock),
  };
});

// ✅ Create axios mock with jest.fn() directly in the mock
jest.mock("../app/common/axiosInstance", () => ({
  get: jest.fn(),
  defaults: { headers: { common: {} } },
}));

import axiosInstance from "../app/common/axiosInstance";

// ✅ Get the mocked axios instance
const axiosGetMock = axiosInstance.get as jest.Mock;

// ✅ Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => (store[key] = value),
    removeItem: (key: string) => delete store[key],
    clear: () => (store = {}),
  };
})();
Object.defineProperty(window, "localStorage", {
  value: localStorageMock,
  writable: true,
});

const ConsumerComponent = () => {
  const { user, email, setUser, setEmail } = useContextData();
  return (
    <>
      <div>{user?.name || "No User"}</div>
      <div>{email || "No Email"}</div>
      <button onClick={() => setUser({ name: "Test User" })}>Set User</button>
      <button onClick={() => setEmail("test@example.com")}>Set Email</button>
    </>
  );
};

describe("UserContextProvider", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.clearAllMocks();
    localStorage.clear();
    // Clear the mock calls
    replaceMock.mockClear();
    axiosGetMock.mockClear();

    // Default mock behavior - return resolved promise
    axiosGetMock.mockResolvedValue({ data: {} });
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it("renders children and provides context values", () => {
    render(
      <UserContextProvider>
        <ConsumerComponent />
      </UserContextProvider>
    );

    expect(screen.getByText("No User")).toBeInTheDocument();
    expect(screen.getByText("No Email")).toBeInTheDocument();

    act(() => {
      screen.getByText("Set User").click();
      screen.getByText("Set Email").click();
    });

    expect(screen.getByText("Test User")).toBeInTheDocument();
    expect(screen.getByText("test@example.com")).toBeInTheDocument();
  });

  it("calls /refresh-token and sets user if token exists", async () => {
    localStorage.setItem("user_token", "mock-token");

    axiosGetMock.mockResolvedValueOnce({
      data: {
        user: { name: "Mock User" },
        token: "new-token",
      },
    });

    render(
      <UserContextProvider>
        <ConsumerComponent />
      </UserContextProvider>
    );

    await waitFor(() => {
      expect(axiosGetMock).toHaveBeenCalledWith("/api/auth/refresh-token");
      expect(localStorage.getItem("user_token")).toBe("new-token");
      expect(screen.getByText("Mock User")).toBeInTheDocument();
    });
  });

  it("removes token and redirects on 401 during refresh", async () => {
    localStorage.setItem("user_token", "expired-token");

    axiosGetMock.mockRejectedValueOnce({
      response: { status: 401 },
    });

    render(
      <UserContextProvider>
        <ConsumerComponent />
      </UserContextProvider>
    );

    // First wait for axios call
    await waitFor(() => {
      expect(axiosGetMock).toHaveBeenCalledWith("/api/auth/refresh-token");
    });

    // Now let state update and redirect logic run
    await act(async () => {
      await Promise.resolve(); // allow promise chains to flush
    });

    await waitFor(() => {
      expect(localStorage.getItem("user_token")).toBeNull();
      expect(replaceMock).toHaveBeenCalledWith("/login");
    });
  });

  it("triggers profile check every 5 minutes and redirects on 401", async () => {
    localStorage.setItem("user_token", "valid-token");

    // First: refresh-token call (success)
    axiosGetMock.mockResolvedValueOnce({
      data: { user: { name: "Initial" }, token: "new-token" },
    });

    render(
      <UserContextProvider>
        <ConsumerComponent />
      </UserContextProvider>
    );

    // Wait for first user fetch
    await waitFor(() => {
      expect(axiosGetMock).toHaveBeenCalledWith("/api/auth/refresh-token");
      expect(screen.getByText("Initial")).toBeInTheDocument();
    });

    // Now mock the profile check to fail with 401
    axiosGetMock.mockRejectedValueOnce({
      response: { status: 401 },
    });

    // Advance timer by 5 minutes to trigger setInterval
    await act(async () => {
      jest.advanceTimersByTime(5 * 60 * 1000);
    });

    // Wait for the profile check and redirect
    await waitFor(() => {
      expect(replaceMock).toHaveBeenCalledWith("/login");
      expect(localStorage.getItem("user_token")).toBeNull();
    });
  });
});
