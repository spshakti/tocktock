import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import StatusFilter from "./StatusFilter";
import { StatusFilterValue } from "../utils/timesheetUtils";

const mockOnChange = vi.fn();

const renderFilter = (value: StatusFilterValue = "all") =>
  render(<StatusFilter value={value} onChange={mockOnChange} />);

describe("StatusFilter", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("button label", () => {
    it("shows 'Status' when value is 'all'", () => {
      renderFilter("all");
      expect(screen.getByText("Status")).toBeInTheDocument();
    });

    it("shows 'Completed' when value is 'completed'", () => {
      renderFilter("completed");
      expect(screen.getByText("Completed")).toBeInTheDocument();
    });

    it("shows 'Incomplete' when value is 'incomplete'", () => {
      renderFilter("incomplete");
      expect(screen.getByText("Incomplete")).toBeInTheDocument();
    });

    it("shows 'Missing' when value is 'missing'", () => {
      renderFilter("missing");
      expect(screen.getByText("Missing")).toBeInTheDocument();
    });
  });

  describe("popover interaction", () => {
    it("opens the popover when button is clicked", async () => {
      renderFilter();
      await userEvent.click(screen.getByText("Status"));
      await waitFor(() => {
        expect(screen.getAllByText("All").length).toBeGreaterThan(0);
      });
    });

    it("renders all status options in popover", async () => {
      renderFilter();
      await userEvent.click(screen.getByText("Status"));
      await waitFor(() => screen.getByText("All"));
      expect(screen.getByText("Completed")).toBeInTheDocument();
      expect(screen.getByText("Incomplete")).toBeInTheDocument();
      expect(screen.getByText("Missing")).toBeInTheDocument();
    });

    it("calls onChange with 'completed' when Completed option is clicked", async () => {
      renderFilter();
      await userEvent.click(screen.getByText("Status"));
      await waitFor(() => screen.getByText("Completed"));
      await userEvent.click(screen.getByText("Completed"));
      expect(mockOnChange).toHaveBeenCalledWith("completed");
    });

    it("calls onChange with 'all' when All option is clicked", async () => {
      renderFilter("completed");
      await userEvent.click(screen.getByText("Completed"));
      await waitFor(() => screen.getByText("All"));
      await userEvent.click(screen.getByText("All"));
      expect(mockOnChange).toHaveBeenCalledWith("all");
    });

    it("calls onChange with 'missing' when Missing is clicked", async () => {
      renderFilter();
      await userEvent.click(screen.getByText("Status"));
      await waitFor(() => screen.getByText("Missing"));
      await userEvent.click(screen.getByText("Missing"));
      expect(mockOnChange).toHaveBeenCalledWith("missing");
    });
  });
});
