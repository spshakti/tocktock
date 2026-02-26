import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import LoginView from "./LoginView";

const mockNavigate = vi.fn();
const mockLogin = vi.fn();

vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react-router-dom")>();
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

vi.mock("../../contexts/AuthContext", () => ({
  useAuth: () => ({
    login: mockLogin,
    user: null,
    isAuthenticated: false,
    isLoading: false,
    logout: vi.fn(),
  }),
}));

const renderView = () =>
  render(
    <MemoryRouter>
      <LoginView />
    </MemoryRouter>
  );

describe("LoginView", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders the branding panel and login form", () => {
    renderView();
    expect(screen.getByText("ticktock")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("name@example.com")).toBeInTheDocument();
  });

  it("navigates to timesheets on successful login", async () => {
    mockLogin.mockResolvedValue(undefined);
    renderView();

    await userEvent.type(
      screen.getByPlaceholderText("name@example.com"),
      "alex@example.com"
    );
    await userEvent.type(screen.getByPlaceholderText("••••••••"), "password123");
    await userEvent.click(screen.getByRole("button", { name: /Sign In/i }));

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/timesheets");
    });
  });

  it("shows error message on failed login", async () => {
    mockLogin.mockRejectedValue(new Error("Unauthorized"));
    renderView();

    await userEvent.type(
      screen.getByPlaceholderText("name@example.com"),
      "bad@example.com"
    );
    await userEvent.type(screen.getByPlaceholderText("••••••••"), "wrongpass");
    await userEvent.click(screen.getByRole("button", { name: /Sign In/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/Invalid email or password/)
      ).toBeInTheDocument();
    });
  });

  it("shows validation error when submitting without credentials", async () => {
    renderView();
    await userEvent.click(screen.getByRole("button", { name: /Sign In/i }));
    expect(
      screen.getByText("Please enter your email and password.")
    ).toBeInTheDocument();
    expect(mockLogin).not.toHaveBeenCalled();
  });

  it("clears the error when a field is edited after failure", async () => {
    mockLogin.mockRejectedValue(new Error("Unauthorized"));
    renderView();

    await userEvent.type(
      screen.getByPlaceholderText("name@example.com"),
      "bad@example.com"
    );
    await userEvent.type(screen.getByPlaceholderText("••••••••"), "wrongpass");
    await userEvent.click(screen.getByRole("button", { name: /Sign In/i }));

    await waitFor(() => {
      expect(screen.getByText(/Invalid email or password/)).toBeInTheDocument();
    });

    await userEvent.type(
      screen.getByPlaceholderText("name@example.com"),
      "x"
    );
    expect(
      screen.queryByText(/Invalid email or password/)
    ).not.toBeInTheDocument();
  });
});
