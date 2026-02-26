import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LoginForm from "./LoginForm";

const mockOnSubmit = vi.fn();
const mockOnError = vi.fn();

const renderForm = (overrides: Partial<React.ComponentProps<typeof LoginForm>> = {}) =>
  render(
    <LoginForm
      error={null}
      onError={mockOnError}
      isLoading={false}
      onSubmit={mockOnSubmit}
      {...overrides}
    />
  );

describe("LoginForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("rendering", () => {
    it("renders the welcome heading", () => {
      renderForm();
      expect(screen.getByText("Welcome back")).toBeInTheDocument();
    });

    it("renders the email field", () => {
      renderForm();
      expect(
        screen.getByPlaceholderText("name@example.com")
      ).toBeInTheDocument();
    });

    it("renders the password field", () => {
      renderForm();
      expect(screen.getByPlaceholderText("••••••••")).toBeInTheDocument();
    });

    it("renders the remember me checkbox", () => {
      renderForm();
      expect(screen.getByRole("checkbox")).toBeInTheDocument();
    });

    it("renders the Sign In button", () => {
      renderForm();
      expect(
        screen.getByRole("button", { name: /Sign In/i })
      ).toBeInTheDocument();
    });

    it("renders the demo hint", () => {
      renderForm();
      expect(screen.getByText(/Demo:/)).toBeInTheDocument();
    });

    it("displays an external error when provided", () => {
      renderForm({ error: "Invalid credentials" });
      expect(screen.getByText("Invalid credentials")).toBeInTheDocument();
    });

    it("does not show error when error is null", () => {
      renderForm({ error: null });
      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });
  });

  describe("validation", () => {
    it("calls onError with validation message when submitting empty form", async () => {
      renderForm();
      await userEvent.click(screen.getByRole("button", { name: /Sign In/i }));
      expect(mockOnError).toHaveBeenCalledWith(
        "Please enter your email and password."
      );
    });

    it("calls onError when only email is missing", async () => {
      renderForm();
      await userEvent.type(screen.getByPlaceholderText("••••••••"), "secret");
      await userEvent.click(screen.getByRole("button", { name: /Sign In/i }));
      expect(mockOnError).toHaveBeenCalledWith(
        "Please enter your email and password."
      );
    });

    it("calls onError when only password is missing", async () => {
      renderForm();
      await userEvent.type(
        screen.getByPlaceholderText("name@example.com"),
        "user@test.com"
      );
      await userEvent.click(screen.getByRole("button", { name: /Sign In/i }));
      expect(mockOnError).toHaveBeenCalledWith(
        "Please enter your email and password."
      );
    });
  });

  describe("submission", () => {
    it("calls onSubmit with email and password when form is valid", async () => {
      renderForm();
      await userEvent.type(
        screen.getByPlaceholderText("name@example.com"),
        "user@test.com"
      );
      await userEvent.type(screen.getByPlaceholderText("••••••••"), "secret123");
      await userEvent.click(screen.getByRole("button", { name: /Sign In/i }));
      expect(mockOnSubmit).toHaveBeenCalledWith("user@test.com", "secret123", false);
    });

    it("submits with rememberMe=true when checkbox is checked", async () => {
      renderForm();
      await userEvent.type(
        screen.getByPlaceholderText("name@example.com"),
        "user@test.com"
      );
      await userEvent.type(screen.getByPlaceholderText("••••••••"), "secret123");
      await userEvent.click(screen.getByRole("checkbox"));
      await userEvent.click(screen.getByRole("button", { name: /Sign In/i }));
      expect(mockOnSubmit).toHaveBeenCalledWith("user@test.com", "secret123", true);
    });

    it("does not call onSubmit when validation fails", async () => {
      renderForm();
      await userEvent.click(screen.getByRole("button", { name: /Sign In/i }));
      expect(mockOnSubmit).not.toHaveBeenCalled();
    });
  });

  describe("error clearing", () => {
    it("calls onError(null) when email field changes", async () => {
      renderForm({ error: "Some error" });
      await userEvent.type(
        screen.getByPlaceholderText("name@example.com"),
        "a"
      );
      expect(mockOnError).toHaveBeenCalledWith(null);
    });

    it("calls onError(null) when password field changes", async () => {
      renderForm({ error: "Some error" });
      await userEvent.type(screen.getByPlaceholderText("••••••••"), "x");
      expect(mockOnError).toHaveBeenCalledWith(null);
    });
  });

  describe("loading state", () => {
    it("renders a disabled submit button with a spinner when loading", () => {
      renderForm({ isLoading: true });
      // Button shows CircularProgress spinner (not text) when isLoading=true
      const btn = screen.getByRole("button");
      expect(btn).toBeDisabled();
      expect(screen.getByRole("progressbar")).toBeInTheDocument();
    });
  });
});
