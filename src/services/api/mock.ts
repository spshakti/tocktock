import MockAdapter from "axios-mock-adapter";
import { v4 as uuidv4 } from "uuid";
import client from "./client";
import {
  mockUsers,
  mockTimesheets,
  mockTimesheetEntries,
  mockProjects,
} from "./mockData";
import { TimesheetEntry } from "../../types";

const mock = new MockAdapter(client, { delayResponse: 400 });

// Auth
mock.onPost("/auth/login").reply((config) => {
  const { email, password } = JSON.parse(config.data as string);
  const user = mockUsers.find((u) => u.email === email);

  if (user && password === "password123") {
    return [200, { token: `mock-token-${uuidv4()}`, user }];
  }
  return [401, { message: "Invalid email or password." }];
});

mock.onPost("/auth/logout").reply(200);

// Users
mock.onGet("/users").reply(200, mockUsers);

// Projects
mock.onGet("/projects").reply(200, mockProjects);

// Timesheets
mock.onGet("/timesheets").reply(200, mockTimesheets);

mock.onGet(new RegExp("/timesheets/[^/]+$")).reply((config) => {
  const id = config.url?.split("/").pop();
  const timesheet = mockTimesheets.find((t) => t.id === id);
  if (timesheet) {
    return [200, timesheet];
  }
  return [404, { message: "Timesheet not found." }];
});

// Timesheet entries
mock.onGet(new RegExp("/timesheets/[^/]+/entries")).reply((config) => {
  const parts = config.url?.split("/") ?? [];
  const timesheetId = parts[2];
  const entries = mockTimesheetEntries.filter(
    (e) => e.timesheetId === timesheetId
  );
  return [200, entries];
});

mock.onPost(new RegExp("/timesheets/[^/]+/entries")).reply((config) => {
  const parts = config.url?.split("/") ?? [];
  const timesheetId = parts[2];
  const entryData = JSON.parse(config.data as string) as Omit<
    TimesheetEntry,
    "id" | "timesheetId"
  >;
  const newEntry: TimesheetEntry = {
    ...entryData,
    id: uuidv4(),
    timesheetId: timesheetId ?? "",
  };
  mockTimesheetEntries.push(newEntry);
  return [201, newEntry];
});

mock
  .onPut(new RegExp("/timesheets/[^/]+/entries/[^/]+"))
  .reply((config) => {
    const parts = config.url?.split("/") ?? [];
    const entryId = parts[parts.length - 1];
    const index = mockTimesheetEntries.findIndex((e) => e.id === entryId);
    if (index !== -1) {
      const updateData = JSON.parse(config.data as string);
      mockTimesheetEntries[index] = {
        ...mockTimesheetEntries[index],
        ...updateData,
      };
      return [200, mockTimesheetEntries[index]];
    }
    return [404, { message: "Entry not found." }];
  });

mock
  .onDelete(new RegExp("/timesheets/[^/]+/entries/[^/]+"))
  .reply((config) => {
    const parts = config.url?.split("/") ?? [];
    const entryId = parts[parts.length - 1];
    const index = mockTimesheetEntries.findIndex((e) => e.id === entryId);
    if (index !== -1) {
      mockTimesheetEntries.splice(index, 1);
      return [200, { message: "Entry deleted." }];
    }
    return [404, { message: "Entry not found." }];
  });

export default mock;
