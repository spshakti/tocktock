import client from "./client";
import { Timesheet, TimesheetEntry, NewEntryFormData } from "../../types";

export const getTimesheets = async (): Promise<Timesheet[]> => {
  const { data } = await client.get<Timesheet[]>("/timesheets");
  return data;
};

export const getTimesheet = async (id: string): Promise<Timesheet> => {
  const { data } = await client.get<Timesheet>(`/timesheets/${id}`);
  return data;
};

export const getTimesheetEntries = async (
  timesheetId: string
): Promise<TimesheetEntry[]> => {
  const { data } = await client.get<TimesheetEntry[]>(
    `/timesheets/${timesheetId}/entries`
  );
  return data;
};

export const createTimesheetEntry = async (
  timesheetId: string,
  entryData: NewEntryFormData
): Promise<TimesheetEntry> => {
  const { data } = await client.post<TimesheetEntry>(
    `/timesheets/${timesheetId}/entries`,
    entryData
  );
  return data;
};

export const updateTimesheetEntry = async (
  timesheetId: string,
  entryId: string,
  entryData: NewEntryFormData
): Promise<TimesheetEntry> => {
  const { data } = await client.put<TimesheetEntry>(
    `/timesheets/${timesheetId}/entries/${entryId}`,
    entryData
  );
  return data;
};

export const deleteTimesheetEntry = async (
  timesheetId: string,
  entryId: string
): Promise<void> => {
  await client.delete(`/timesheets/${timesheetId}/entries/${entryId}`);
};

export const getProjects = async (): Promise<string[]> => {
  const { data } = await client.get<string[]>("/projects");
  return data;
};
