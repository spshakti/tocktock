import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Table, TableBody } from "@mui/material";
import TimesheetRow from "./TimesheetRow";
import { TimesheetRow as TimesheetRowType } from "../utils/timesheetUtils";

const mockOnAction = vi.fn();

const makeRow = (overrides: Partial<TimesheetRowType> = {}): TimesheetRowType => ({
  id: "ts-1",
  weekNumber: 3,
  weekStartDate: "Jan 21",
  weekEndDate: "Jan 27",
  formattedDate: "21 - 27 January, 2025",
  project: "Project A",
  label: "Week 3",
  status: "in_progress",
  progress: 50,
  totalHours: 20,
  derivedStatus: "incomplete",
  ...overrides,
});

// MUI TableRow must be inside Table > TableBody
const renderRow = (row: TimesheetRowType) =>
  render(
    <Table>
      <TableBody>
        <TimesheetRow row={row} onAction={mockOnAction} />
      </TableBody>
    </Table>
  );

describe("TimesheetRow", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders the week number", () => {
    renderRow(makeRow({ weekNumber: 3 }));
    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("renders the formatted date", () => {
    renderRow(makeRow());
    expect(screen.getByText("21 - 27 January, 2025")).toBeInTheDocument();
  });

  it("renders the INCOMPLETE chip for incomplete status", () => {
    renderRow(makeRow({ derivedStatus: "incomplete" }));
    expect(screen.getByText("INCOMPLETE")).toBeInTheDocument();
  });

  it("renders the COMPLETED chip for completed status", () => {
    renderRow(makeRow({ derivedStatus: "completed", totalHours: 40 }));
    expect(screen.getByText("COMPLETED")).toBeInTheDocument();
  });

  it("renders the MISSING chip for missing status", () => {
    renderRow(makeRow({ derivedStatus: "missing", totalHours: 0 }));
    expect(screen.getByText("MISSING")).toBeInTheDocument();
  });

  it("renders 'Update' action label for incomplete", () => {
    renderRow(makeRow({ derivedStatus: "incomplete" }));
    expect(screen.getByRole("button", { name: "Update" })).toBeInTheDocument();
  });

  it("renders 'View' action label for completed", () => {
    renderRow(makeRow({ derivedStatus: "completed" }));
    expect(screen.getByRole("button", { name: "View" })).toBeInTheDocument();
  });

  it("renders 'Create' action label for missing", () => {
    renderRow(makeRow({ derivedStatus: "missing" }));
    expect(screen.getByRole("button", { name: "Create" })).toBeInTheDocument();
  });

  it("calls onAction with the row id when action button is clicked", async () => {
    renderRow(makeRow({ id: "ts-abc", derivedStatus: "incomplete" }));
    await userEvent.click(screen.getByRole("button", { name: "Update" }));
    expect(mockOnAction).toHaveBeenCalledWith("ts-abc");
  });
});
