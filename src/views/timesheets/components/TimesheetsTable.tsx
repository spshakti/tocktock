import React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import CircularProgress from "@mui/material/CircularProgress";
import SortArrow from "./SortArrow";
import TimesheetRow from "./TimesheetRow";
import { TimesheetRow as TimesheetRowType } from "../utils/timesheetUtils";

const HEADER_CELL_SX = {
  fontWeight: 600,
  fontSize: 12,
  color: "#6B7280",
  textTransform: "uppercase" as const,
  letterSpacing: "0.06em",
  borderBottom: "1px solid #E5E7EB",
  py: 1.5,
};

export interface TimesheetsTableProps {
  rows: TimesheetRowType[];
  isLoading: boolean;
  onAction: (id: string) => void;
}

const TimesheetsTable: React.FC<TimesheetsTableProps> = ({
  rows,
  isLoading,
  onAction,
}) => (
  <TableContainer>
    <Table>
      <TableHead>
        <TableRow>
          <TableCell sx={{ ...HEADER_CELL_SX, width: 90 }}>
            <span className="flex items-center gap-1">
              WEEK # <SortArrow />
            </span>
          </TableCell>
          <TableCell sx={HEADER_CELL_SX}>
            <span className="flex items-center gap-1">
              DATE <SortArrow />
            </span>
          </TableCell>
          <TableCell sx={{ ...HEADER_CELL_SX, width: 180 }}>
            <span className="flex items-center gap-1">
              STATUS <SortArrow />
            </span>
          </TableCell>
          <TableCell align="right" sx={{ ...HEADER_CELL_SX, width: 110 }}>
            ACTIONS
          </TableCell>
        </TableRow>
      </TableHead>

      <TableBody>
        {isLoading ? (
          <TableRow>
            <TableCell colSpan={4} align="center" sx={{ py: 8 }}>
              <CircularProgress size={32} />
            </TableCell>
          </TableRow>
        ) : rows.length === 0 ? (
          <TableRow>
            <TableCell colSpan={4} align="center" sx={{ py: 8 }}>
              <span className="text-sm text-gray-400">
                No timesheets match your filters.
              </span>
            </TableCell>
          </TableRow>
        ) : (
          rows.map((row) => (
            <TimesheetRow key={row.id} row={row} onAction={onAction} />
          ))
        )}
      </TableBody>
    </Table>
  </TableContainer>
);

export default TimesheetsTable;
