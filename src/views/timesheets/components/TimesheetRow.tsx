import React from "react";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import Chip from "@mui/material/Chip";
import {
  TimesheetRow as TimesheetRowType,
  DERIVED_STATUS_CONFIG,
  getActionLabel,
} from "../utils/timesheetUtils";

export interface TimesheetRowProps {
  row: TimesheetRowType;
  onAction: (id: string) => void;
}

const TimesheetRow: React.FC<TimesheetRowProps> = ({ row, onAction }) => {
  const statusCfg = DERIVED_STATUS_CONFIG[row.derivedStatus];

  return (
    <TableRow
      sx={{
        "&:hover": { backgroundColor: "#F9FAFB" },
        "&:not(:last-child) td": { borderBottom: "1px solid #F3F4F6" },
      }}
    >
      <TableCell sx={{ color: "#374151", fontSize: 14, fontWeight: 500, py: 2 }}>
        {row.weekNumber}
      </TableCell>

      <TableCell sx={{ color: "#6B7280", fontSize: 14, py: 2 }}>
        {row.formattedDate}
      </TableCell>

      <TableCell sx={{ py: 2 }}>
        <Chip
          label={statusCfg.label}
          size="small"
          sx={{
            backgroundColor: statusCfg.backgroundColor,
            color: statusCfg.color,
            fontWeight: 700,
            fontSize: 11,
            letterSpacing: "0.04em",
            height: 24,
            borderRadius: "6px",
          }}
        />
      </TableCell>

      <TableCell align="right" sx={{ py: 2 }}>
        <button
          onClick={() => onAction(row.id)}
          className="text-sm font-medium text-blue-600 hover:text-blue-800 bg-transparent border-none cursor-pointer whitespace-nowrap transition-colors"
          style={{ fontFamily: "inherit" }}
        >
          {getActionLabel(row.derivedStatus)}
        </button>
      </TableCell>
    </TableRow>
  );
};

export default TimesheetRow;
