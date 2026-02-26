import React, { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Header from "../../components/Header/Header";
import AddEntryModal from "../../components/AddEntryModal/AddEntryModal";
import {
  getTimesheet,
  getTimesheetEntries,
  createTimesheetEntry,
  updateTimesheetEntry,
  deleteTimesheetEntry,
} from "../../services/api/timesheets";
import { Timesheet, TimesheetEntry, NewEntryFormData } from "../../types";
import {
  entryToFormData,
  formatWeekRange,
  groupByDate,
  sortDates,
  TARGET_HOURS,
} from "./utils/weeklyTimesheetUtils";
import WeekProgressBar from "./components/WeekProgressBar";
import DateEntriesGroup from "./components/DateEntriesGroup";
import EmptyEntriesState from "./components/EmptyEntriesState";

const WeeklyTimesheetView: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const [timesheet, setTimesheet] = useState<Timesheet | null>(null);
  const [entries, setEntries] = useState<TimesheetEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [editingEntry, setEditingEntry] = useState<TimesheetEntry | null>(null);

  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [activeEntryId, setActiveEntryId] = useState<string | null>(null);

  // ── Fetch ───────────────────────────────────────────────────────────────────
  const fetchData = useCallback(async () => {
    if (!id) return;
    setIsLoading(true);
    setError(null);
    try {
      const [tsData, entriesData] = await Promise.all([
        getTimesheet(id),
        getTimesheetEntries(id),
      ]);
      setTimesheet(tsData);
      setEntries(entriesData);
    } catch {
      setError("Failed to load timesheet data. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ── Handlers ────────────────────────────────────────────────────────────────
  const handleSubmitEntry = async (formData: NewEntryFormData) => {
    if (!id) return;
    setIsSubmitting(true);
    try {
      if (editingEntry) {
        const updated = await updateTimesheetEntry(id, editingEntry.id, formData);
        setEntries((prev) =>
          prev.map((e) => (e.id === updated.id ? updated : e))
        );
      } else {
        const newEntry = await createTimesheetEntry(id, formData);
        setEntries((prev) => [...prev, newEntry]);
      }
    } catch {
      setError("Failed to save entry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingEntry(null);
  };

  const handleOpenAddModal = () => {
    setEditingEntry(null);
    setIsModalOpen(true);
  };

  const handleOpenMenu = (e: React.MouseEvent<HTMLElement>, entryId: string) => {
    setMenuAnchor(e.currentTarget);
    setActiveEntryId(entryId);
  };

  const handleCloseMenu = () => {
    setMenuAnchor(null);
    setActiveEntryId(null);
  };

  const handleEditEntry = () => {
    const entry = entries.find((e) => e.id === activeEntryId) ?? null;
    setEditingEntry(entry);
    setIsModalOpen(true);
    handleCloseMenu();
  };

  const handleDeleteEntry = async () => {
    if (!activeEntryId || !id) return;
    const entryId = activeEntryId;
    handleCloseMenu();
    setDeletingId(entryId);
    try {
      await deleteTimesheetEntry(id, entryId);
      setEntries((prev) => prev.filter((e) => e.id !== entryId));
    } catch {
      setError("Failed to delete entry. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  // ── Derived values ───────────────────────────────────────────────────────────
  const totalHours = entries.reduce((sum, e) => sum + e.hours, 0);
  const grouped = groupByDate(entries);
  const dates = sortDates(Object.keys(grouped));

  // ── Render ───────────────────────────────────────────────────────────────────
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <main className="flex-1 px-8 py-8">
        <div className="max-w-4xl mx-auto">

          {/* ── Page header ── */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                This week&apos;s timesheet
              </h1>
              {timesheet && (
                <p className="text-sm text-gray-500 mt-1">
                  {formatWeekRange(
                    timesheet.weekStartDate,
                    timesheet.weekEndDate
                  )}
                </p>
              )}
            </div>

            {!isLoading && timesheet && (
              <WeekProgressBar
                totalHours={totalHours}
                targetHours={TARGET_HOURS}
              />
            )}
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

          {/* ── Content ── */}
          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <CircularProgress />
            </div>
          ) : (
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
              {entries.length === 0 ? (
                <EmptyEntriesState onAdd={handleOpenAddModal} />
              ) : (
                dates.map((date, dateIdx) => (
                  <DateEntriesGroup
                    key={date}
                    date={date}
                    entries={grouped[date]}
                    deletingId={deletingId}
                    onOpenMenu={handleOpenMenu}
                    onAddTask={handleOpenAddModal}
                    showDivider={dateIdx > 0}
                  />
                ))
              )}
            </div>
          )}
        </div>
      </main>

      {/* Three-dot context menu */}
      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={handleCloseMenu}
        PaperProps={{
          elevation: 2,
          sx: {
            borderRadius: "8px",
            border: "1px solid #E5E7EB",
            minWidth: 120,
            mt: 0.5,
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          },
        }}
      >
        <MenuItem
          onClick={handleEditEntry}
          sx={{ fontSize: 14, color: "#374151", py: 1 }}
        >
          Edit
        </MenuItem>
        <MenuItem
          onClick={handleDeleteEntry}
          sx={{ fontSize: 14, color: "#EF4444", py: 1 }}
        >
          Delete
        </MenuItem>
      </Menu>

      <AddEntryModal
        open={isModalOpen}
        onClose={handleModalClose}
        onSubmit={handleSubmitEntry}
        isSubmitting={isSubmitting}
        mode={editingEntry ? "edit" : "add"}
        initialData={editingEntry ? entryToFormData(editingEntry) : undefined}
      />
    </div>
  );
};

export default WeeklyTimesheetView;
