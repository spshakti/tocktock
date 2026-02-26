import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import TimesheetsTable from "./TimesheetsTable";
import { TimesheetRow } from "../utils/timesheetUtils";

const mockOnAction = vi.fn();

const makeRow = (id: string, weekNumber: number, derivedStatus: TimesheetRow["derivedStatus"]): TimesheetRow => ({
  id,
  weekNumber,
  weekStartDate: "Jan 21",
  weekEndDate: "Jan 27",
  formattedDate: "21 - 27 January, 2025",
  project: "Project A",
  label: `Week ${weekNumber}`,
  status: "in_progress",
  progress: 50,
  totalHours: derivedStatus === "completed" ? 40 : derivedStatus === "incomplete" ? 20 : 0,
  derivedStatus,
});

describe("TimesheetsTable", () => {
  it("shows a loading spinner when isLoading is true", () => {
    render(
      <TimesheetsTable rows={[]} isLoading={true} onAction={mockOnAction} />
    );
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });

  it("shows empty state message when no rows and not loading", () => {
    render(
      <TimesheetsTable rows={[]} isLoading={false} onAction={mockOnAction} />
    );
    expect(
      screen.getByText("No timesheets match your filters.")
    ).toBeInTheDocument();
  });

  it("renders column headers", () => {
    render(
      <TimesheetsTable rows={[]} isLoading={false} onAction={mockOnAction} />
    );
    expect(screen.getByText(/WEEK #/i)).toBeInTheDocument();
    expect(screen.getByText(/DATE/i)).toBeInTheDocument();
    expect(screen.getByText(/STATUS/i)).toBeInTheDocument();
    expect(screen.getByText(/ACTIONS/i)).toBeInTheDocument();
  });

  it("renders a row for each item", () => {
    const rows = [
      makeRow("1", 1, "completed"),
      makeRow("2", 2, "incomplete"),
    ];
    render(
      <TimesheetsTable rows={rows} isLoading={false} onAction={mockOnAction} />
    );
    expect(screen.getByText("COMPLETED")).toBeInTheDocument();
    expect(screen.getByText("INCOMPLETE")).toBeInTheDocument();
  });

  it("renders the formatted dates for each row", () => {
    const rows = [makeRow("1", 1, "completed")];
    render(
      <TimesheetsTable rows={rows} isLoading={false} onAction={mockOnAction} />
    );
    expect(screen.getByText("21 - 27 January, 2025")).toBeInTheDocument();
  });
});
