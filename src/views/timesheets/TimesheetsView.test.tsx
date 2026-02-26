import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import TimesheetsView from "./TimesheetsView";
import { Timesheet } from "../../types";

const mockNavigate = vi.fn();

vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react-router-dom")>();
  return { ...actual, useNavigate: () => mockNavigate };
});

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
  getTimesheets: vi.fn(),
}));

import { getTimesheets } from "../../services/api/timesheets";

const mockTimesheets: Timesheet[] = [
  {
    id: "ts-1",
    weekStartDate: "Jan 21",
    weekEndDate: "Jan 27",
    project: "Project A",
    label: "Week 1",
    status: "completed",
    progress: 100,
    totalHours: 40,
  },
  {
    id: "ts-2",
    weekStartDate: "Jan 28",
    weekEndDate: "Feb 3",
    project: "Project B",
    label: "Week 2",
    status: "in_progress",
    progress: 50,
    totalHours: 20,
  },
  {
    id: "ts-3",
    weekStartDate: "Feb 4",
    weekEndDate: "Feb 10",
    project: "Project C",
    label: "Week 3",
    status: "not_started",
    progress: 0,
    totalHours: 0,
  },
];

const renderView = () =>
  render(
    <MemoryRouter>
      <TimesheetsView />
    </MemoryRouter>
  );

describe("TimesheetsView", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(getTimesheets).mockResolvedValue(mockTimesheets);
  });

  it("shows a loading spinner initially", () => {
    renderView();
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });

  it("renders the page title", async () => {
    renderView();
    await waitFor(() => {
      expect(screen.getByText("Your Timesheets")).toBeInTheDocument();
    });
  });

  it("renders timesheets after loading", async () => {
    renderView();
    await waitFor(() => {
      expect(screen.getByText("COMPLETED")).toBeInTheDocument();
      expect(screen.getByText("INCOMPLETE")).toBeInTheDocument();
      expect(screen.getByText("MISSING")).toBeInTheDocument();
    });
  });

  it("shows an error message when API fails", async () => {
    vi.mocked(getTimesheets).mockRejectedValue(new Error("Network error"));
    renderView();
    await waitFor(() => {
      expect(
        screen.getByText("Failed to load timesheets. Please try again.")
      ).toBeInTheDocument();
    });
  });

  it("renders filter controls", async () => {
    renderView();
    await waitFor(() => {
      expect(screen.getByText("Date Range")).toBeInTheDocument();
      expect(screen.getByText("Status")).toBeInTheDocument();
    });
  });

  it("navigates to detail view when action button is clicked", async () => {
    renderView();
    await waitFor(() => screen.getAllByText("View"));
    await userEvent.click(screen.getAllByText("View")[0]);
    expect(mockNavigate).toHaveBeenCalledWith("/timesheets/ts-1");
  });

  it("renders pagination controls after loading", async () => {
    renderView();
    await waitFor(() => {
      expect(screen.getByText("Previous")).toBeInTheDocument();
      expect(screen.getByText("Next")).toBeInTheDocument();
    });
  });

  it("filters rows by status", async () => {
    renderView();
    await waitFor(() => screen.getByText("Status"));

    await userEvent.click(screen.getByText("Status"));
    await waitFor(() => screen.getByText("Completed"));
    await userEvent.click(screen.getByText("Completed"));

    await waitFor(() => {
      expect(screen.getByText("COMPLETED")).toBeInTheDocument();
      expect(screen.queryByText("INCOMPLETE")).not.toBeInTheDocument();
    });
  });

  it("shows empty state when filter matches nothing", async () => {
    vi.mocked(getTimesheets).mockResolvedValue([
      { ...mockTimesheets[0], totalHours: 40 },
    ]);
    renderView();
    await waitFor(() => screen.getByText("Status"));

    await userEvent.click(screen.getByText("Status"));
    await waitFor(() => screen.getByText("Missing"));
    await userEvent.click(screen.getByText("Missing"));

    await waitFor(() => {
      expect(
        screen.getByText("No timesheets match your filters.")
      ).toBeInTheDocument();
    });
  });
});
