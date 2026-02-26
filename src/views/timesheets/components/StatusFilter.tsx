import React, { useState } from "react";
import Popover from "@mui/material/Popover";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {
  StatusFilterValue,
  STATUS_FILTER_OPTIONS,
} from "../utils/timesheetUtils";

export interface StatusFilterProps {
  value: StatusFilterValue;
  onChange: (status: StatusFilterValue) => void;
}

const StatusFilter: React.FC<StatusFilterProps> = ({ value, onChange }) => {
  const [anchor, setAnchor] = useState<null | HTMLElement>(null);

  const label =
    value === "all"
      ? "Status"
      : STATUS_FILTER_OPTIONS.find((o) => o.value === value)?.label ?? "Status";

  return (
    <>
      <button
        onClick={(e) => setAnchor(e.currentTarget)}
        className={`flex items-center gap-2 px-4 py-2 text-sm border rounded-md bg-white cursor-pointer whitespace-nowrap transition-colors ${
          value !== "all"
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
            borderRadius: "10px",
            minWidth: 180,
            mt: 0.5,
            boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
            border: "1px solid #E5E7EB",
            overflow: "hidden",
          },
        }}
      >
        {STATUS_FILTER_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => {
              onChange(opt.value);
              setAnchor(null);
            }}
            className={`w-full text-left px-4 py-2.5 text-sm cursor-pointer border-none transition-colors ${
              value === opt.value
                ? "bg-blue-50 text-blue-700 font-medium"
                : "bg-white text-gray-700 hover:bg-gray-50"
            }`}
            style={{ fontFamily: "inherit", display: "block" }}
          >
            {opt.label}
          </button>
        ))}
      </Popover>
    </>
  );
};

export default StatusFilter;
