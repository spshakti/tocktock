import React from "react";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import { PAGE_SIZE_OPTIONS } from "../utils/timesheetUtils";

export interface TablePaginationProps {
  page: number;
  totalPages: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

const TablePagination: React.FC<TablePaginationProps> = ({
  page,
  totalPages,
  pageSize,
  onPageChange,
  onPageSizeChange,
}) => {
  const renderPageNumbers = () => {
    const pages: (number | "...")[] = [];

    if (totalPages <= 8) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      const leftSib = Math.max(2, page - 2);
      const rightSib = Math.min(totalPages - 1, page + 2);
      pages.push(1);
      if (leftSib > 2) pages.push("...");
      for (let i = leftSib; i <= rightSib; i++) pages.push(i);
      if (rightSib < totalPages - 1) pages.push("...");
      pages.push(totalPages);
    }

    return pages.map((p, i) => {
      if (p === "...")
        return (
          <span key={`e${i}`} className="px-1 text-sm text-gray-400 select-none">
            ...
          </span>
        );
      return (
        <button
          key={p}
          onClick={() => onPageChange(p as number)}
          className={`min-w-[30px] h-[30px] px-1 text-sm rounded-md border-none cursor-pointer transition-colors ${
            page === p
              ? "bg-blue-600 text-white font-semibold"
              : "bg-transparent text-gray-600 hover:bg-gray-100"
          }`}
        >
          {p}
        </button>
      );
    });
  };

  return (
    <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100">
      <FormControl size="small">
        <Select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          sx={{
            fontSize: 13,
            borderRadius: "8px",
            "& .MuiSelect-select": { py: "5px" },
          }}
        >
          {PAGE_SIZE_OPTIONS.map((n) => (
            <MenuItem key={n} value={n} sx={{ fontSize: 13 }}>
              {n} per page
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <div className="flex items-center gap-0.5">
        <button
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page === 1}
          className="px-3 py-1.5 text-sm text-gray-600 disabled:text-gray-300 bg-transparent border-none cursor-pointer hover:text-gray-900 disabled:cursor-default transition-colors"
          style={{ fontFamily: "inherit" }}
        >
          Previous
        </button>

        {renderPageNumbers()}

        <button
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          disabled={page === totalPages}
          className="px-3 py-1.5 text-sm text-gray-600 disabled:text-gray-300 bg-transparent border-none cursor-pointer hover:text-gray-900 disabled:cursor-default transition-colors"
          style={{ fontFamily: "inherit" }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default TablePagination;
