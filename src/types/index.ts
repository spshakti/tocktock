export interface User {
  id: string;
  name: string;
  email: string;
}

export interface AuthCredentials {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export type TimesheetStatus = "in_progress" | "completed" | "not_started";

export interface Timesheet {
  id: string;
  weekStartDate: string;
  weekEndDate: string;
  project: string;
  label: string;
  status: TimesheetStatus;
  progress: number;
  totalHours: number;
}

export interface TimesheetEntry {
  id: string;
  timesheetId: string;
  project: string;
  taskName: string;
  date: string;
  hours: number;
  note?: string;
}

export interface NewEntryFormData {
  project: string;
  taskName: string;
  date: string;
  hours: number;
  note: string;
}
