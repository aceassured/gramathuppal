import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import SideBar from "@/components/layout/SideBar";
import "@testing-library/jest-dom";
import { toast } from "react-toastify";

// Mocks
const replaceMock = jest.fn();
const setUserMock = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({
    replace: replaceMock,
    push: jest.fn(),
    refresh: jest.fn(),
  }),
  usePathname: () => "/dashboard",
}));

jest.mock("@/app/Context", () => ({
  useContextData: () => ({
    user: { name: "Mock User" },
    setUser: setUserMock,
  }),
}));

jest.mock("@/app/common/axiosInstance", () => ({
  delete: jest.fn(),
}));

jest.mock("react-toastify", () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
  },
  ToastContainer: () => <div />,
}));

jest.mock("next/image", () => (props: any) => <img {...props} />);

describe("SideBar Component", () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });

  it("renders sidebar links", () => {
    render(<SideBar setIsShow={jest.fn()} />);
    expect(screen.getByText("Dashboard")).toBeInTheDocument();
    expect(screen.getByText("Cattle Management")).toBeInTheDocument();
    expect(screen.getByText("Milk Production")).toBeInTheDocument();
    expect(screen.getByText("Logout")).toBeInTheDocument();
  });

  it("handles logout correctly", async () => {
    const axios = require("@/app/common/axiosInstance");
    axios.delete.mockResolvedValue({ data: { message: "Logged out successfully" } });

    render(<SideBar setIsShow={jest.fn()} />);

    // Simulate clicking the logout element
    fireEvent.click(screen.getByText("Logout"));

    await waitFor(() => {
      expect(axios.delete).toHaveBeenCalledWith("/api/auth/logout");
      expect(localStorage.getItem("user_token")).toBeNull();
      expect(setUserMock).toHaveBeenCalledWith({});
      expect(replaceMock).toHaveBeenCalledWith("/login");
      expect(toast.success).toHaveBeenCalledWith("Logged out successfully");
    });
  });
});

it("shows error toast and still navigates to login on logout failure", async () => {
  const axios = require("@/app/common/axiosInstance");
  axios.delete.mockRejectedValue({
    response: { data: { message: "Logout failed due to server error" } },
  });

  render(<SideBar setIsShow={jest.fn()} />);

  fireEvent.click(screen.getByText("Logout"));

  await waitFor(() => {
    expect(axios.delete).toHaveBeenCalledWith("/api/auth/logout");
    expect(setUserMock).toHaveBeenCalledWith({});
    expect(replaceMock).toHaveBeenCalledWith("/login");
    expect(toast.error).toHaveBeenCalledWith("Logout failed due to server error");
  });
});

