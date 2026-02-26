import React, { useState, useMemo } from "react";
import Popover from "@mui/material/Popover";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { TimesheetRow, parseMockDate } from "../utils/timesheetUtils";

export interface DateRangeFilterProps {
  rows: TimesheetRow[];
  fromWeek: string;
  toWeek: string;
  onApply: (from: string, to: string) => void;
  onClear: () => void;
}

const DateRangeFilter: React.FC<DateRangeFilterProps> = ({
  rows,
  fromWeek,
  toWeek,
  onApply,
  onClear,
}) => {
  const [anchor, setAnchor] = useState<null | HTMLElement>(null);
  const [pendingFrom, setPendingFrom] = useState("");
  const [pendingTo, setPendingTo] = useState("");

  // Extract unique week start/end dates from actual data, sorted chronologically
  const fromOptions = useMemo(
    () =>
      [...new Set(rows.map((r) => r.weekStartDate))].sort(
        (a, b) => parseMockDate(a).getTime() - parseMockDate(b).getTime()
      ),
    [rows]
  );

  const toOptions = useMemo(
    () =>
      [...new Set(rows.map((r) => r.weekEndDate))].sort(
        (a, b) => parseMockDate(a).getTime() - parseMockDate(b).getTime()
      ),
    [rows]
  );

  const handleOpen = (e: React.MouseEvent<HTMLElement>) => {
    setPendingFrom(fromWeek);
    setPendingTo(toWeek);
    setAnchor(e.currentTarget);
  };

  const handleApply = () => {
    onApply(pendingFrom, pendingTo);
    setAnchor(null);
  };

  const handleClear = () => {
    setPendingFrom("");
    setPendingTo("");
    onClear();
    setAnchor(null);
  };

  const isActive = Boolean(fromWeek || toWeek);
  const label = isActive
    ? `${fromWeek || "Any"} – ${toWeek || "Any"}`
    : "Date Range";

  return (
    <>
      <button
        onClick={handleOpen}
        className={`flex items-center gap-2 px-4 py-2 text-sm border rounded-md bg-white cursor-pointer whitespace-nowrap transition-colors ${
          isActive
            ? "border-blue-500 text-blue-700"
            : "border-gray-300 text-gray-600 hover:border-gray-400"
        }`}
        style={{ fontFamily: "inherit" }}
      >
        {label}
        <KeyboardArrowDownIcon sx={{ fontSize: 16 }} />
      </button>

      <Popover
        open={Boolean(anchor)}
        anchorEl={anchor}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        PaperProps={{
          sx: {
            p: 2.5,
            borderRadius: "10px",
            width: 260,
            mt: 0.5,
            boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
            border: "1px solid #E5E7EB",
          },
        }}
      >
        <div className="flex flex-col gap-3">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Date Range
          </p>

          {/* From — week start dates from column data */}
          <FormControl size="small" fullWidth>
            <InputLabel id="dr-from-label">From</InputLabel>
            <Select
              labelId="dr-from-label"
              label="From"
              value={pendingFrom}
              onChange={(e) => setPendingFrom(e.target.value)}
              sx={{ borderRadius: "8px" }}
            >
              <MenuItem value="">
                <em>Any</em>
              </MenuItem>
              {fromOptions.map((d) => (
                <MenuItem key={d} value={d}>
                  {d}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* To — week end dates from column data */}
          <FormControl size="small" fullWidth>
            <InputLabel id="dr-to-label">To</InputLabel>
            <Select
              labelId="dr-to-label"
              label="To"
              value={pendingTo}
              onChange={(e) => setPendingTo(e.target.value)}
              sx={{ borderRadius: "8px" }}
            >
              <MenuItem value="">
                <em>Any</em>
              </MenuItem>
              {toOptions.map((d) => (
                <MenuItem key={d} value={d}>
                  {d}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <div className="flex gap-2 justify-end pt-1">
            <button
              onClick={handleClear}
              className="px-3 py-1.5 text-xs text-gray-600 border border-gray-300 rounded-md bg-white cursor-pointer hover:bg-gray-50 transition-colors"
              style={{ fontFamily: "inherit" }}
            >
              Clear
            </button>
            <button
              onClick={handleApply}
              className="px-3 py-1.5 text-xs text-white bg-blue-600 rounded-md cursor-pointer hover:bg-blue-700 transition-colors border-none"
              style={{ fontFamily: "inherit" }}
            >
              Apply
            </button>
          </div>
        </div>
      </Popover>
    </>
  );
};

export default DateRangeFilter;
