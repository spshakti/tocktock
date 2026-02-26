import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import DateRangeFilter from "./DateRangeFilter";
import { TimesheetRow } from "../utils/timesheetUtils";

const mockOnApply = vi.fn();
const mockOnClear = vi.fn();

const sampleRows: TimesheetRow[] = [
  {
    id: "1", weekNumber: 1, weekStartDate: "Jan 21", weekEndDate: "Jan 27",
    formattedDate: "21 - 27 January, 2025", project: "A", label: "W1",
    status: "completed", progress: 100, totalHours: 40, derivedStatus: "completed",
  },
  {
    id: "2", weekNumber: 2, weekStartDate: "Jan 28", weekEndDate: "Feb 3",
    formattedDate: "28 January - 3 February, 2025", project: "A", label: "W2",
    status: "in_progress", progress: 50, totalHours: 20, derivedStatus: "incomplete",
  },
  {
    id: "3", weekNumber: 3, weekStartDate: "Feb 4", weekEndDate: "Feb 10",
    formattedDate: "4 - 10 February, 2025", project: "A", label: "W3",
    status: "not_started", progress: 0, totalHours: 0, derivedStatus: "missing",
  },
];

const renderFilter = (
  overrides: Partial<React.ComponentProps<typeof DateRangeFilter>> = {}
) =>
  render(
    <DateRangeFilter
      rows={sampleRows}
      fromWeek=""
      toWeek=""
      onApply={mockOnApply}
      onClear={mockOnClear}
      {...overrides}
    />
  );

describe("DateRangeFilter", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("button label", () => {
    it("shows 'Date Range' when no filter is active", () => {
      renderFilter();
      expect(screen.getByText("Date Range")).toBeInTheDocument();
    });

    it("shows the selected week when fromWeek is set", () => {
      renderFilter({ fromWeek: "Jan 21" });
      expect(screen.getByText(/Jan 21/)).toBeInTheDocument();
    });

    it("shows 'Any' for the unset end when only fromWeek is provided", () => {
      renderFilter({ fromWeek: "Jan 21" });
      expect(screen.getByText(/Any/)).toBeInTheDocument();
    });

    it("shows both weeks when both are set", () => {
      renderFilter({ fromWeek: "Jan 21", toWeek: "Feb 3" });
      expect(screen.getByText("Jan 21 – Feb 3")).toBeInTheDocument();
    });
  });

  describe("popover — From options from data", () => {
    it("opens the popover on button click", async () => {
      renderFilter();
      await userEvent.click(screen.getByText("Date Range"));
      await waitFor(() => {
        expect(screen.getByText(/Date Range/i, { selector: "p" })).toBeInTheDocument();
      });
    });

    it("lists all weekStartDate values from the rows as From options", async () => {
      renderFilter();
      await userEvent.click(screen.getByText("Date Range"));

      // Open the From select
      const fromCombo = await screen.findAllByRole("combobox");
      await userEvent.click(fromCombo[0]);

      await waitFor(() => {
        expect(screen.getByRole("option", { name: "Jan 21" })).toBeInTheDocument();
        expect(screen.getByRole("option", { name: "Jan 28" })).toBeInTheDocument();
        expect(screen.getByRole("option", { name: "Feb 4" })).toBeInTheDocument();
      });
    });

    it("lists all weekEndDate values from the rows as To options", async () => {
      renderFilter();
      await userEvent.click(screen.getByText("Date Range"));

      const fromCombo = await screen.findAllByRole("combobox");
      await userEvent.click(fromCombo[1]);

      await waitFor(() => {
        expect(screen.getByRole("option", { name: "Jan 27" })).toBeInTheDocument();
        expect(screen.getByRole("option", { name: "Feb 3" })).toBeInTheDocument();
        expect(screen.getByRole("option", { name: "Feb 10" })).toBeInTheDocument();
      });
    });
  });

  describe("popover — Apply and Clear", () => {
    it("calls onApply with selected weeks when Apply is clicked", async () => {
      renderFilter();
      await userEvent.click(screen.getByText("Date Range"));

      const [fromCombo] = await screen.findAllByRole("combobox");
      await userEvent.click(fromCombo);
      await userEvent.click(await screen.findByRole("option", { name: "Jan 21" }));

      await userEvent.click(screen.getByText("Apply"));
      expect(mockOnApply).toHaveBeenCalledWith("Jan 21", "");
    });

    it("closes popover when Apply is clicked", async () => {
      renderFilter();
      await userEvent.click(screen.getByText("Date Range"));
      await waitFor(() => screen.getByText("Apply"));
      await userEvent.click(screen.getByText("Apply"));
      await waitFor(() => {
        expect(screen.queryAllByRole("combobox")).toHaveLength(0);
      });
    });

    it("calls onClear and closes popover when Clear is clicked", async () => {
      renderFilter({ fromWeek: "Jan 21", toWeek: "Feb 10" });
      await userEvent.click(screen.getByText("Jan 21 – Feb 10"));
      await waitFor(() => screen.getByText("Clear"));
      await userEvent.click(screen.getByText("Clear"));

      expect(mockOnClear).toHaveBeenCalled();
      await waitFor(() => {
        expect(screen.queryAllByRole("combobox")).toHaveLength(0);
      });
    });
  });

  describe("empty rows", () => {
    it("shows no options when rows is empty", async () => {
      render(
        <DateRangeFilter
          rows={[]}
          fromWeek=""
          toWeek=""
          onApply={mockOnApply}
          onClear={mockOnClear}
        />
      );
      await userEvent.click(screen.getByText("Date Range"));

      const [fromCombo] = await screen.findAllByRole("combobox");
      await userEvent.click(fromCombo);

      // Only the "Any" option should be present
      const options = await screen.findAllByRole("option");
      expect(options).toHaveLength(1);
      expect(within(options[0]).getByText(/Any/i)).toBeInTheDocument();
    });
  });
});
