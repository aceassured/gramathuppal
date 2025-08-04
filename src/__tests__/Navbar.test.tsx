import { render, screen, fireEvent } from "@testing-library/react";
import Navbar from "@/components/layout/Navbar"; // adjust path as needed
import "@testing-library/jest-dom";
import { act } from "react";

// Mocks
jest.mock("next/image", () => (props: any) => {
  const { priority, ...rest } = props;
  return <img {...rest} />;
});

jest.mock("next/navigation", () => ({
  useRouter: () => ({
    replace: jest.fn(),
    push: jest.fn(),
    refresh: jest.fn(),
  }),
  usePathname: () => "/dashboard",
}));

const mockSetIsShow = jest.fn();

describe("Navbar Component", () => {
  beforeEach(() => {
    localStorage.clear();
    mockSetIsShow.mockClear();
  });

  it("renders logo and default user initials when no userDetails in localStorage", () => {
    render(<Navbar isShow={false} setIsShow={mockSetIsShow} />);
    expect(screen.getByAltText("logo")).toBeInTheDocument();
    expect(screen.getByText("U")).toBeInTheDocument(); // Default initial
    expect(screen.getByText("User")).toBeInTheDocument(); // Default role
    expect(screen.getByText("user@example.com")).toBeInTheDocument();
  });

  it("renders user initials and email from localStorage", () => {
    localStorage.setItem(
      "userDetails",
      JSON.stringify({ email: "admin@test.com", role: "Admin" })
    );
    render(<Navbar isShow={false} setIsShow={mockSetIsShow} />);
    expect(screen.getByText("a")).toBeInTheDocument();
    expect(screen.getByText("Admin")).toBeInTheDocument();
    expect(screen.getByText("admin@test.com")).toBeInTheDocument();
  });

  it("calls setIsShow when menu icon is clicked", () => {
    render(<Navbar isShow={false} setIsShow={mockSetIsShow} />);
    const icon = screen.getByAltText("menuIcon");
    fireEvent.click(icon);
    expect(mockSetIsShow).toHaveBeenCalledWith(true);
  });
it("handles invalid JSON in localStorage gracefully", () => {
  localStorage.setItem("userDetails", "{invalid json}");
  const consoleSpy = jest.spyOn(console, "error").mockImplementation(() => {});

  render(<Navbar isShow={false} setIsShow={mockSetIsShow} />);

  expect(consoleSpy).toHaveBeenCalledWith(
    "Invalid userDetails in localStorage:",
    expect.any(SyntaxError)
  );

  consoleSpy.mockRestore();
});

});
