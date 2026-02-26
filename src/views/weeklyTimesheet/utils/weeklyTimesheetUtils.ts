import { TimesheetEntry, NewEntryFormData } from "../../../types";

// ── Project chip colours ──────────────────────────────────────────────────────
export const PROJECT_CHIP_COLORS: Record<string, { bg: string; color: string }> = {
  "Homepage Development": { bg: "#DBEAFE", color: "#1E40AF" },
  "Mobile App Redesign": { bg: "#FCE7F3", color: "#9D174D" },
  "API Integration": { bg: "#EDE9FE", color: "#5B21B6" },
  "Dashboard Analytics": { bg: "#D1FAE5", color: "#065F46" },
  "User Authentication": { bg: "#FEF3C7", color: "#92400E" },
};

export const getChipColor = (project: string) =>
  PROJECT_CHIP_COLORS[project] ?? { bg: "#F3F4F6", color: "#374151" };

// ── Date helpers ──────────────────────────────────────────────────────────────
export const MONTH_FULL: Record<string, string> = {
  Jan: "January", Feb: "February", Mar: "March", Apr: "April",
  May: "May", Jun: "June", Jul: "July", Aug: "August",
  Sep: "September", Oct: "October", Nov: "November", Dec: "December",
};

export const MONTH_NUM: Record<string, number> = {
  Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6,
  Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12,
};

// "Jan 21" → "2025-01-21"
export const toInputDate = (mockDate: string): string => {
  const [mon, day] = mockDate.split(" ");
  const m = MONTH_NUM[mon] ?? 1;
  const year = m === 12 ? 2024 : 2025;
  return `${year}-${String(m).padStart(2, "0")}-${String(parseInt(day, 10)).padStart(2, "0")}`;
};

export const entryToFormData = (entry: TimesheetEntry): NewEntryFormData => ({
  project: entry.project,
  taskName: entry.taskName,
  date: toInputDate(entry.date),
  hours: entry.hours,
  note: entry.note ?? "",
});

// "Jan 21" + "Jan 27" → "21 - 27 January, 2025"
export const formatWeekRange = (start: string, end: string): string => {
  const [sMon, sDayStr] = start.split(" ");
  const [eMon, eDayStr] = end.split(" ");
  const sDay = parseInt(sDayStr, 10);
  const eDay = parseInt(eDayStr, 10);
  const eMonNum = MONTH_NUM[eMon] ?? 1;
  const year = eMonNum === 12 ? 2024 : 2025;
  if (sMon === eMon) {
    return `${sDay} - ${eDay} ${MONTH_FULL[sMon]}, ${year}`;
  }
  return `${sDay} ${MONTH_FULL[sMon]} - ${eDay} ${MONTH_FULL[eMon]}, ${year}`;
};

export const groupByDate = (
  entries: TimesheetEntry[]
): Record<string, TimesheetEntry[]> =>
  entries.reduce<Record<string, TimesheetEntry[]>>((acc, entry) => {
    if (!acc[entry.date]) acc[entry.date] = [];
    acc[entry.date].push(entry);
    return acc;
  }, {});

export const sortDates = (dates: string[]): string[] =>
  [...dates].sort((a, b) => {
    const [aM, aD] = a.split(" ");
    const [bM, bD] = b.split(" ");
    const diff = (MONTH_NUM[aM] ?? 0) - (MONTH_NUM[bM] ?? 0);
    return diff !== 0 ? diff : parseInt(aD, 10) - parseInt(bD, 10);
  });

export const TARGET_HOURS = 40;
