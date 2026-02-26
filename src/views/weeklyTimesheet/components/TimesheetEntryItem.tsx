import React from "react";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import CircularProgress from "@mui/material/CircularProgress";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import { TimesheetEntry } from "../../../types";
import { getChipColor } from "../utils/weeklyTimesheetUtils";

export interface TimesheetEntryItemProps {
  entry: TimesheetEntry;
  isDeleting: boolean;
  onOpenMenu: (e: React.MouseEvent<HTMLElement>, entryId: string) => void;
}

const TimesheetEntryItem: React.FC<TimesheetEntryItemProps> = ({
  entry,
  isDeleting,
  onOpenMenu,
}) => {
  const chipColor = getChipColor(entry.project);

  return (
    <div className="flex items-center justify-between px-6 py-3 border-b border-gray-50 hover:bg-gray-50 transition-colors">
      <span className="text-sm text-gray-800 flex-1 min-w-0 truncate">
        {entry.taskName}
      </span>

      <div className="flex items-center gap-3 shrink-0">
        <span className="text-sm text-gray-500">{entry.hours} hrs</span>
        <Chip
          label={entry.project}
          size="small"
          sx={{
            backgroundColor: chipColor.bg,
            color: chipColor.color,
            fontWeight: 500,
            height: 22,
            fontSize: 11,
          }}
        />
        <IconButton
          size="small"
          onClick={(e) => onOpenMenu(e, entry.id)}
          disabled={isDeleting}
          sx={{
            color: "#9CA3AF",
            "&:hover": { color: "#374151" },
            p: "4px",
          }}
        >
          {isDeleting ? (
            <CircularProgress size={14} color="inherit" />
          ) : (
            <MoreHorizIcon sx={{ fontSize: 18 }} />
          )}
        </IconButton>
      </div>
    </div>
  );
};

export default TimesheetEntryItem;
