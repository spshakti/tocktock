import { describe, it, expect } from "vitest";
import {
  getChipColor,
  toInputDate,
  formatWeekRange,
  groupByDate,
  sortDates,
  entryToFormData,
  PROJECT_CHIP_COLORS,
} from "./weeklyTimesheetUtils";
import { TimesheetEntry } from "../../../types";

describe("getChipColor", () => {
  it("returns the correct color for a known project", () => {
    const result = getChipColor("Homepage Development");
    expect(result).toEqual(PROJECT_CHIP_COLORS["Homepage Development"]);
  });

  it("returns a fallback gray color for an unknown project", () => {
    const result = getChipColor("Unknown Project XYZ");
    expect(result).toEqual({ bg: "#F3F4F6", color: "#374151" });
  });
});

describe("toInputDate", () => {
  it("converts 'Jan 21' to '2025-01-21'", () => {
    expect(toInputDate("Jan 21")).toBe("2025-01-21");
  });

  it("converts 'Feb 3' to '2025-02-03'", () => {
    expect(toInputDate("Feb 3")).toBe("2025-02-03");
  });

  it("converts 'Dec 23' to '2024-12-23'", () => {
    expect(toInputDate("Dec 23")).toBe("2024-12-23");
  });
});

describe("formatWeekRange", () => {
  it("formats a same-month range", () => {
    expect(formatWeekRange("Jan 21", "Jan 27")).toBe("21 - 27 January, 2025");
  });

  it("formats a cross-month range", () => {
    expect(formatWeekRange("Jan 28", "Feb 3")).toBe(
      "28 January - 3 February, 2025"
    );
  });

  it("handles December (year 2024) correctly", () => {
    expect(formatWeekRange("Dec 23", "Dec 29")).toBe(
      "23 - 29 December, 2024"
    );
  });
});

describe("groupByDate", () => {
  const entries: TimesheetEntry[] = [
    { id: "1", timesheetId: "ts", project: "P", taskName: "T1", date: "Jan 21", hours: 2 },
    { id: "2", timesheetId: "ts", project: "P", taskName: "T2", date: "Jan 21", hours: 3 },
    { id: "3", timesheetId: "ts", project: "P", taskName: "T3", date: "Jan 22", hours: 4 },
  ];

  it("groups entries by their date", () => {
    const result = groupByDate(entries);
    expect(Object.keys(result)).toHaveLength(2);
    expect(result["Jan 21"]).toHaveLength(2);
    expect(result["Jan 22"]).toHaveLength(1);
  });

  it("preserves all entry fields", () => {
    const result = groupByDate(entries);
    expect(result["Jan 21"][0].taskName).toBe("T1");
  });
});

describe("sortDates", () => {
  it("sorts date strings by month then day", () => {
    const dates = ["Feb 3", "Jan 21", "Jan 7", "Mar 1"];
    const result = sortDates(dates);
    expect(result).toEqual(["Jan 7", "Jan 21", "Feb 3", "Mar 1"]);
  });

  it("does not mutate the original array", () => {
    const dates = ["Feb 3", "Jan 21"];
    const original = [...dates];
    sortDates(dates);
    expect(dates).toEqual(original);
  });

  it("handles a single date", () => {
    expect(sortDates(["Mar 15"])).toEqual(["Mar 15"]);
  });
});

describe("entryToFormData", () => {
  const entry: TimesheetEntry = {
    id: "e1",
    timesheetId: "ts-1",
    project: "Homepage Development",
    taskName: "Fix header",
    date: "Jan 21",
    hours: 3,
    note: "Some note",
  };

  it("converts entry fields to form data shape", () => {
    const result = entryToFormData(entry);
    expect(result.project).toBe("Homepage Development");
    expect(result.taskName).toBe("Fix header");
    expect(result.hours).toBe(3);
    expect(result.note).toBe("Some note");
  });

  it("converts date to input format", () => {
    const result = entryToFormData(entry);
    expect(result.date).toBe("2025-01-21");
  });

  it("defaults note to empty string when undefined", () => {
    const entryWithoutNote = { ...entry, note: undefined };
    const result = entryToFormData(entryWithoutNote);
    expect(result.note).toBe("");
  });
});
