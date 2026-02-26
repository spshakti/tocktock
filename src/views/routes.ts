export const ROUTES = {
  LOGIN: "/login",
  TIMESHEETS: "/timesheets",
  TIMESHEET_DETAIL: "/timesheets/:id",
} as const;

export const buildTimesheetDetailRoute = (id: string): string =>
  `/timesheets/${id}`;
