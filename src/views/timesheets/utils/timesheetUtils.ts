import { Timesheet } from "../../../types";

// ── Derived status ────────────────────────────────────────────────────────────
export type DerivedStatus = "completed" | "incomplete" | "missing";

export const DERIVED_STATUS_CONFIG: Record<
  DerivedStatus,
  { label: string; color: string; backgroundColor: string }
> = {
  completed: { label: "COMPLETED", color: "#16A34A", backgroundColor: "#DCFCE7" },
  incomplete: { label: "INCOMPLETE", color: "#CA8A04", backgroundColor: "#FEF9C3" },
  missing: { label: "MISSING", color: "#DB2777", backgroundColor: "#FCE7F3" },
};

export const getDerivedStatus = (totalHours: number): DerivedStatus => {
  if (totalHours >= 40) return "completed";
  if (totalHours > 0) return "incomplete";
  return "missing";
};

export const getActionLabel = (status: DerivedStatus): string => {
  if (status === "completed") return "View";
  if (status === "incomplete") return "Update";
  return "Create";
};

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

// "Jan 21" → Date
export const parseMockDate = (s: string): Date => {
  const [mon, day] = s.split(" ");
  const m = MONTH_NUM[mon] ?? 1;
  const year = m === 12 ? 2024 : 2025;
  return new Date(year, m - 1, parseInt(day, 10));
};

// "Jan 21" + "Jan 27" → "21 - 27 January, 2025"
export const formatWeekDateRange = (startStr: string, endStr: string): string => {
  const [startMon, startDayStr] = startStr.split(" ");
  const [endMon, endDayStr] = endStr.split(" ");
  const startDay = parseInt(startDayStr, 10);
  const endDay = parseInt(endDayStr, 10);
  const endMonNum = MONTH_NUM[endMon] ?? 1;
  const year = endMonNum === 12 ? 2024 : 2025;
  if (startMon === endMon) {
    return `${startDay} - ${endDay} ${MONTH_FULL[startMon]}, ${year}`;
  }
  return `${startDay} ${MONTH_FULL[startMon]} - ${endDay} ${MONTH_FULL[endMon]}, ${year}`;
};

// ── Enriched row type ─────────────────────────────────────────────────────────
export type TimesheetRow = Timesheet & {
  weekNumber: number;
  derivedStatus: DerivedStatus;
  formattedDate: string;
};

export const enrichTimesheets = (timesheets: Timesheet[]): TimesheetRow[] =>
  [...timesheets]
    .sort(
      (a, b) =>
        parseMockDate(a.weekStartDate).getTime() -
        parseMockDate(b.weekStartDate).getTime()
    )
    .map((ts, i) => ({
      ...ts,
      weekNumber: i + 1,
      derivedStatus: getDerivedStatus(ts.totalHours),
      formattedDate: formatWeekDateRange(ts.weekStartDate, ts.weekEndDate),
    }));

// ── Filter types ──────────────────────────────────────────────────────────────
export type StatusFilterValue = "all" | DerivedStatus;

export const STATUS_FILTER_OPTIONS: { value: StatusFilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "completed", label: "Completed" },
  { value: "incomplete", label: "Incomplete" },
  { value: "missing", label: "Missing" },
];

export const PAGE_SIZE_OPTIONS = [5, 10, 25];
