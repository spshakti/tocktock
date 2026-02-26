import React from "react";
import Divider from "@mui/material/Divider";
import { TimesheetEntry } from "../../../types";
import TimesheetEntryItem from "./TimesheetEntryItem";

export interface DateEntriesGroupProps {
  date: string;
  entries: TimesheetEntry[];
  deletingId: string | null;
  onOpenMenu: (e: React.MouseEvent<HTMLElement>, entryId: string) => void;
  onAddTask: () => void;
  showDivider: boolean;
}

const DateEntriesGroup: React.FC<DateEntriesGroupProps> = ({
  date,
  entries,
  deletingId,
  onOpenMenu,
  onAddTask,
  showDivider,
}) => (
  <div>
    {showDivider && <Divider />}

    <div className="px-6 pt-5 pb-2">
      <span className="text-sm font-semibold text-gray-900">{date}</span>
    </div>

    {entries.map((entry) => (
      <TimesheetEntryItem
        key={entry.id}
        entry={entry}
        isDeleting={deletingId === entry.id}
        onOpenMenu={onOpenMenu}
      />
    ))}

    <div className="px-6 py-3">
      <button
        onClick={onAddTask}
        className="w-full flex items-center justify-center gap-1.5 py-2.5 text-sm font-medium text-blue-600 border border-blue-200 rounded-md bg-white hover:bg-blue-50 transition-colors cursor-pointer"
        style={{ fontFamily: "inherit" }}
      >
        + Add new task
      </button>
    </div>
  </div>
);

export default DateEntriesGroup;
