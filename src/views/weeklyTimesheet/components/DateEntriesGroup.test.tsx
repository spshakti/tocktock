import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import DateEntriesGroup from "./DateEntriesGroup";
import { TimesheetEntry } from "../../../types";

const mockOpenMenu = vi.fn();
const mockAddTask = vi.fn();

const makeEntries = (): TimesheetEntry[] => [
  {
    id: "e-1",
    timesheetId: "ts-1",
    project: "Homepage Development",
    taskName: "Fix header",
    date: "Jan 21",
    hours: 2,
  },
  {
    id: "e-2",
    timesheetId: "ts-1",
    project: "API Integration",
    taskName: "Write endpoint",
    date: "Jan 21",
    hours: 4,
  },
];

describe("DateEntriesGroup", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders the date heading", () => {
    render(
      <DateEntriesGroup
        date="Jan 21"
        entries={makeEntries()}
        deletingId={null}
        onOpenMenu={mockOpenMenu}
        onAddTask={mockAddTask}
        showDivider={false}
      />
    );
    expect(screen.getByText("Jan 21")).toBeInTheDocument();
  });

  it("renders all entries for the date", () => {
    render(
      <DateEntriesGroup
        date="Jan 21"
        entries={makeEntries()}
        deletingId={null}
        onOpenMenu={mockOpenMenu}
        onAddTask={mockAddTask}
        showDivider={false}
      />
    );
    expect(screen.getByText("Fix header")).toBeInTheDocument();
    expect(screen.getByText("Write endpoint")).toBeInTheDocument();
  });

  it("renders the Add new task button", () => {
    render(
      <DateEntriesGroup
        date="Jan 21"
        entries={makeEntries()}
        deletingId={null}
        onOpenMenu={mockOpenMenu}
        onAddTask={mockAddTask}
        showDivider={false}
      />
    );
    expect(
      screen.getByRole("button", { name: /Add new task/i })
    ).toBeInTheDocument();
  });

  it("calls onAddTask when Add new task button is clicked", async () => {
    render(
      <DateEntriesGroup
        date="Jan 21"
        entries={makeEntries()}
        deletingId={null}
        onOpenMenu={mockOpenMenu}
        onAddTask={mockAddTask}
        showDivider={false}
      />
    );
    await userEvent.click(screen.getByRole("button", { name: /Add new task/i }));
    expect(mockAddTask).toHaveBeenCalledTimes(1);
  });

  it("renders a divider when showDivider is true", () => {
    const { container } = render(
      <DateEntriesGroup
        date="Jan 21"
        entries={makeEntries()}
        deletingId={null}
        onOpenMenu={mockOpenMenu}
        onAddTask={mockAddTask}
        showDivider={true}
      />
    );
    expect(container.querySelector("hr")).toBeInTheDocument();
  });

  it("does not render a divider when showDivider is false", () => {
    const { container } = render(
      <DateEntriesGroup
        date="Jan 21"
        entries={makeEntries()}
        deletingId={null}
        onOpenMenu={mockOpenMenu}
        onAddTask={mockAddTask}
        showDivider={false}
      />
    );
    expect(container.querySelector("hr")).not.toBeInTheDocument();
  });
});
