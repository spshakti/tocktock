import React, { useEffect, useState, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Paper from "@mui/material/Paper";
import Alert from "@mui/material/Alert";
import Header from "../../components/Header/Header";
import { getTimesheets } from "../../services/api/timesheets";
import { buildTimesheetDetailRoute } from "../routes";
import {
  TimesheetRow,
  StatusFilterValue,
  enrichTimesheets,
  parseMockDate,
} from "./utils/timesheetUtils";
import DateRangeFilter from "./components/DateRangeFilter";
import StatusFilter from "./components/StatusFilter";
import TimesheetsTable from "./components/TimesheetsTable";
import TablePagination from "./components/TablePagination";

const TimesheetsView: React.FC = () => {
  const navigate = useNavigate();
  const [rows, setRows] = useState<TimesheetRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [fromWeek, setFromWeek] = useState("");
  const [toWeek, setToWeek] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<StatusFilterValue>("all");

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  // ── Fetch ───────────────────────────────────────────────────────────────────
  const fetchTimesheets = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getTimesheets();
      setRows(enrichTimesheets(data));
    } catch {
      setError("Failed to load timesheets. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTimesheets();
  }, [fetchTimesheets]);

  useEffect(() => {
    setPage(1);
  }, [selectedStatus, fromWeek, toWeek, pageSize]);

  // ── Filtering ───────────────────────────────────────────────────────────────
  const filtered = useMemo(() => {
    return rows.filter((row) => {
      if (selectedStatus !== "all" && row.derivedStatus !== selectedStatus) {
        return false;
      }
      if (fromWeek && parseMockDate(row.weekStartDate) < parseMockDate(fromWeek)) {
        return false;
      }
      if (toWeek && parseMockDate(row.weekEndDate) > parseMockDate(toWeek)) {
        return false;
      }
      return true;
    });
  }, [rows, selectedStatus, fromWeek, toWeek]);

  // ── Pagination ──────────────────────────────────────────────────────────────
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));

  const paginated = useMemo(
    () => filtered.slice((page - 1) * pageSize, page * pageSize),
    [filtered, page, pageSize]
  );

  const handleApplyDateRange = (from: string, to: string) => {
    setFromWeek(from);
    setToWeek(to);
  };

  const handleClearDateRange = () => {
    setFromWeek("");
    setToWeek("");
  };

  const handleView = (id: string) => {
    navigate(buildTimesheetDetailRoute(id));
  };

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <main className="flex-1 px-8 py-8">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            Your Timesheets
          </h1>

          {/* ── Filter bar ── */}
          <div className="flex items-center gap-3 mb-5">
            <DateRangeFilter
              rows={rows}
              fromWeek={fromWeek}
              toWeek={toWeek}
              onApply={handleApplyDateRange}
              onClear={handleClearDateRange}
            />
            <StatusFilter
              value={selectedStatus}
              onChange={setSelectedStatus}
            />
          </div>

          {/* Error */}
          {error && (
            <Alert
              severity="error"
              onClose={() => setError(null)}
              className="!mb-5 !rounded-lg"
            >
              {error}
            </Alert>
          )}

          {/* ── Table ── */}
          <Paper
            elevation={0}
            sx={{
              border: "1px solid #E5E7EB",
              borderRadius: "12px",
              overflow: "hidden",
              backgroundColor: "#fff",
            }}
          >
            <TimesheetsTable
              rows={paginated}
              isLoading={isLoading}
              onAction={handleView}
            />

            {!isLoading && (
              <TablePagination
                page={page}
                totalPages={totalPages}
                pageSize={pageSize}
                onPageChange={setPage}
                onPageSizeChange={setPageSize}
              />
            )}
          </Paper>

          <p className="text-center text-xs text-gray-400 mt-8">
            © 2024 tentwenty. All rights reserved.
          </p>
        </div>
      </main>
    </div>
  );
};

export default TimesheetsView;
