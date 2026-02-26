import { describe, it, expect } from "vitest";
import {
  getDerivedStatus,
  getActionLabel,
  formatWeekDateRange,
  parseMockDate,
  enrichTimesheets,
} from "./timesheetUtils";
import { Timesheet } from "../../../types";

describe("getDerivedStatus", () => {
  it("returns 'completed' for exactly 40 hours", () => {
    expect(getDerivedStatus(40)).toBe("completed");
  });

  it("returns 'completed' for more than 40 hours", () => {
    expect(getDerivedStatus(45)).toBe("completed");
  });

  it("returns 'incomplete' for 1 hour", () => {
    expect(getDerivedStatus(1)).toBe("incomplete");
  });

  it("returns 'incomplete' for 39 hours", () => {
    expect(getDerivedStatus(39)).toBe("incomplete");
  });

  it("returns 'missing' for 0 hours", () => {
    expect(getDerivedStatus(0)).toBe("missing");
  });
});

describe("getActionLabel", () => {
  it("returns 'View' for completed status", () => {
    expect(getActionLabel("completed")).toBe("View");
  });

  it("returns 'Update' for incomplete status", () => {
    expect(getActionLabel("incomplete")).toBe("Update");
  });

  it("returns 'Create' for missing status", () => {
    expect(getActionLabel("missing")).toBe("Create");
  });
});

describe("parseMockDate", () => {
  it("parses a January date as 2025", () => {
    const d = parseMockDate("Jan 21");
    expect(d.getFullYear()).toBe(2025);
    expect(d.getMonth()).toBe(0); // January = 0
    expect(d.getDate()).toBe(21);
  });

  it("parses a December date as 2024", () => {
    const d = parseMockDate("Dec 23");
    expect(d.getFullYear()).toBe(2024);
    expect(d.getMonth()).toBe(11); // December = 11
    expect(d.getDate()).toBe(23);
  });
});

describe("formatWeekDateRange", () => {
  it("formats a same-month range", () => {
    expect(formatWeekDateRange("Jan 21", "Jan 27")).toBe(
      "21 - 27 January, 2025"
    );
  });

  it("formats a cross-month range", () => {
    expect(formatWeekDateRange("Jan 28", "Feb 3")).toBe(
      "28 January - 3 February, 2025"
    );
  });

  it("handles December (year 2024) correctly", () => {
    expect(formatWeekDateRange("Dec 23", "Dec 29")).toBe(
      "23 - 29 December, 2024"
    );
  });

  it("formats March range in 2025", () => {
    expect(formatWeekDateRange("Mar 3", "Mar 9")).toBe("3 - 9 March, 2025");
  });
});

describe("enrichTimesheets", () => {
  const mockTimesheets: Timesheet[] = [
    {
      id: "2",
      weekStartDate: "Feb 4",
      weekEndDate: "Feb 10",
      project: "Project B",
      label: "Week 2",
      status: "in_progress",
      progress: 50,
      totalHours: 20,
    },
    {
      id: "1",
      weekStartDate: "Jan 21",
      weekEndDate: "Jan 27",
      project: "Project A",
      label: "Week 1",
      status: "completed",
      progress: 100,
      totalHours: 40,
    },
  ];

  it("sorts timesheets by week start date ascending", () => {
    const result = enrichTimesheets(mockTimesheets);
    expect(result[0].id).toBe("1");
    expect(result[1].id).toBe("2");
  });

  it("assigns week numbers starting from 1", () => {
    const result = enrichTimesheets(mockTimesheets);
    expect(result[0].weekNumber).toBe(1);
    expect(result[1].weekNumber).toBe(2);
  });

  it("derives 'completed' status for 40 hours", () => {
    const result = enrichTimesheets(mockTimesheets);
    const ts40h = result.find((r) => r.id === "1");
    expect(ts40h?.derivedStatus).toBe("completed");
  });

  it("derives 'incomplete' status for 20 hours", () => {
    const result = enrichTimesheets(mockTimesheets);
    const ts20h = result.find((r) => r.id === "2");
    expect(ts20h?.derivedStatus).toBe("incomplete");
  });

  it("enriches with formattedDate", () => {
    const result = enrichTimesheets(mockTimesheets);
    expect(result[0].formattedDate).toBe("21 - 27 January, 2025");
  });

  it("does not mutate the original array", () => {
    const original = [...mockTimesheets];
    enrichTimesheets(mockTimesheets);
    expect(mockTimesheets[0].id).toBe(original[0].id);
  });
});
