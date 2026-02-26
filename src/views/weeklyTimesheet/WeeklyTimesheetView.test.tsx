import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import WeeklyTimesheetView from "./WeeklyTimesheetView";
import { Timesheet, TimesheetEntry } from "../../types";

vi.mock("../../contexts/AuthContext", () => ({
  useAuth: () => ({
    user: { id: "u1", name: "Alex", email: "alex@example.com" },
    isAuthenticated: true,
    isLoading: false,
    login: vi.fn(),
    logout: vi.fn(),
  }),
}));

vi.mock("../../services/api/timesheets", () => ({
  getTimesheet: vi.fn(),
  getTimesheetEntries: vi.fn(),
  createTimesheetEntry: vi.fn(),
  updateTimesheetEntry: vi.fn(),
  deleteTimesheetEntry: vi.fn(),
}));

vi.mock("../../services/api/timesheets", () => ({
  getTimesheet: vi.fn(),
  getTimesheetEntries: vi.fn(),
  createTimesheetEntry: vi.fn(),
  updateTimesheetEntry: vi.fn(),
  deleteTimesheetEntry: vi.fn(),
  getProjects: vi.fn().mockResolvedValue([]),
}));

import {
  getTimesheet,
  getTimesheetEntries,
  deleteTimesheetEntry,
} from "../../services/api/timesheets";

const mockTimesheet: Timesheet = {
  id: "ts-1",
  weekStartDate: "Jan 21",
  weekEndDate: "Jan 27",
  project: "Project A",
  label: "Week 1",
  status: "in_progress",
  progress: 50,
  totalHours: 20,
};

const mockEntries: TimesheetEntry[] = [
  {
    id: "e-1",
    timesheetId: "ts-1",
    project: "Homepage Development",
    taskName: "Fix header",
    date: "Jan 21",
    hours: 3,
  },
  {
    id: "e-2",
    timesheetId: "ts-1",
    project: "API Integration",
    taskName: "Write endpoint",
    date: "Jan 22",
    hours: 5,
  },
];

const renderView = () =>
  render(
    <MemoryRouter initialEntries={["/timesheets/ts-1"]}>
      <Routes>
        <Route path="/timesheets/:id" element={<WeeklyTimesheetView />} />
      </Routes>
    </MemoryRouter>
  );

describe("WeeklyTimesheetView", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(getTimesheet).mockResolvedValue(mockTimesheet);
    vi.mocked(getTimesheetEntries).mockResolvedValue(mockEntries);
  });

  it("shows a loading spinner initially", () => {
    renderView();
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });

  it("renders the page title after loading", async () => {
    renderView();
    await waitFor(() => {
      expect(screen.getByText(/This week's timesheet/i)).toBeInTheDocument();
    });
  });

  it("renders the week date range after loading", async () => {
    renderView();
    await waitFor(() => {
      expect(screen.getByText("21 - 27 January, 2025")).toBeInTheDocument();
    });
  });

  it("renders all time entries after loading", async () => {
    renderView();
    await waitFor(() => {
      expect(screen.getByText("Fix header")).toBeInTheDocument();
      expect(screen.getByText("Write endpoint")).toBeInTheDocument();
    });
  });

  it("renders the progress bar with total hours", async () => {
    renderView();
    await waitFor(() => {
      expect(screen.getByText("8/40 hrs")).toBeInTheDocument();
    });
  });

  it("shows error message when API fails", async () => {
    vi.mocked(getTimesheet).mockRejectedValue(new Error("Network error"));
    renderView();
    await waitFor(() => {
      expect(
        screen.getByText("Failed to load timesheet data. Please try again.")
      ).toBeInTheDocument();
    });
  });

  it("shows empty state when there are no entries", async () => {
    vi.mocked(getTimesheetEntries).mockResolvedValue([]);
    renderView();
    await waitFor(() => {
      expect(
        screen.getByText("No time entries yet for this week.")
      ).toBeInTheDocument();
    });
  });

  it("renders Add new task buttons for each date group", async () => {
    renderView();
    await waitFor(() => {
      const addButtons = screen.getAllByRole("button", { name: /Add new task/i });
      expect(addButtons.length).toBe(2); // one per date group
    });
  });

  it("deletes an entry when Delete is selected from the context menu", async () => {
    vi.mocked(deleteTimesheetEntry).mockResolvedValue(undefined);
    renderView();

    await waitFor(() => screen.getByText("Fix header"));

    // Open three-dot menu for first entry
    const menuButtons = screen.getAllByRole("button", { name: "" });
    await userEvent.click(menuButtons[0]);

    await waitFor(() => screen.getByText("Delete"));
    await userEvent.click(screen.getByText("Delete"));

    await waitFor(() => {
      expect(deleteTimesheetEntry).toHaveBeenCalledWith("ts-1", "e-1");
    });
  });
});
