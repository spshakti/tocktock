import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TimesheetEntryItem from "./TimesheetEntryItem";
import { TimesheetEntry } from "../../../types";

const mockOpenMenu = vi.fn();

const makeEntry = (overrides: Partial<TimesheetEntry> = {}): TimesheetEntry => ({
  id: "e-1",
  timesheetId: "ts-1",
  project: "Homepage Development",
  taskName: "Fix navbar",
  date: "Jan 21",
  hours: 3,
  note: "Some note",
  ...overrides,
});

describe("TimesheetEntryItem", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders the task name", () => {
    render(
      <TimesheetEntryItem
        entry={makeEntry()}
        isDeleting={false}
        onOpenMenu={mockOpenMenu}
      />
    );
    expect(screen.getByText("Fix navbar")).toBeInTheDocument();
  });

  it("renders the hours", () => {
    render(
      <TimesheetEntryItem
        entry={makeEntry({ hours: 3 })}
        isDeleting={false}
        onOpenMenu={mockOpenMenu}
      />
    );
    expect(screen.getByText("3 hrs")).toBeInTheDocument();
  });

  it("renders the project chip", () => {
    render(
      <TimesheetEntryItem
        entry={makeEntry({ project: "Homepage Development" })}
        isDeleting={false}
        onOpenMenu={mockOpenMenu}
      />
    );
    expect(screen.getByText("Homepage Development")).toBeInTheDocument();
  });

  it("renders the three-dot menu button when not deleting", () => {
    render(
      <TimesheetEntryItem
        entry={makeEntry()}
        isDeleting={false}
        onOpenMenu={mockOpenMenu}
      />
    );
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("calls onOpenMenu with correct entryId when menu button is clicked", async () => {
    render(
      <TimesheetEntryItem
        entry={makeEntry({ id: "e-99" })}
        isDeleting={false}
        onOpenMenu={mockOpenMenu}
      />
    );
    await userEvent.click(screen.getByRole("button"));
    expect(mockOpenMenu).toHaveBeenCalledTimes(1);
    const [, entryId] = mockOpenMenu.mock.calls[0];
    expect(entryId).toBe("e-99");
  });

  it("disables the menu button when isDeleting is true", () => {
    render(
      <TimesheetEntryItem
        entry={makeEntry()}
        isDeleting={true}
        onOpenMenu={mockOpenMenu}
      />
    );
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("shows a spinner when isDeleting is true", () => {
    render(
      <TimesheetEntryItem
        entry={makeEntry()}
        isDeleting={true}
        onOpenMenu={mockOpenMenu}
      />
    );
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });
});
