import React, { useState, useEffect } from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Button, { BUTTON_VARIANTS } from "../../atoms/Button";
import { NewEntryFormData } from "../../types";
import { getProjects } from "../../services/api/timesheets";

interface AddEntryModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: NewEntryFormData) => Promise<void>;
  isSubmitting?: boolean;
  initialData?: NewEntryFormData;
  mode?: "add" | "edit";
}

const INITIAL_FORM: NewEntryFormData = {
  project: "",
  taskName: "",
  date: "",
  hours: 0,
  note: "",
};

const AddEntryModal: React.FC<AddEntryModalProps> = ({
  open,
  onClose,
  onSubmit,
  isSubmitting = false,
  initialData,
  mode = "add",
}) => {
  const [form, setForm] = useState<NewEntryFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<NewEntryFormData>>({});
  const [projects, setProjects] = useState<string[]>([]);

  useEffect(() => {
    if (open) {
      setForm(initialData ?? INITIAL_FORM);
      setErrors({});
      getProjects()
        .then(setProjects)
        .catch(() => setProjects([]));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const handleClose = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    onClose();
  };

  const validate = (): boolean => {
    const newErrors: Partial<NewEntryFormData> = {};
    if (!form.project) {
      newErrors.project = "Project is required";
    }
    if (!form.taskName.trim()) {
      newErrors.taskName = "Task name is required";
    }
    if (!form.date) {
      newErrors.date = "Date is required";
    }
    if (!form.hours || form.hours <= 0) {
      newErrors.hours = 0.001;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) {
      return;
    }
    await onSubmit(form);
    handleClose();
  };

  const handleChange = (
    field: keyof NewEntryFormData,
    value: string | number
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field] !== undefined) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{ sx: { borderRadius: "12px" } }}
    >
      {/* Title */}
      <DialogTitle
        component="div"
        sx={{ p: 0 }}
      >
        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-900">
            {mode === "edit" ? "Edit Entry" : "Add New Entry"}
          </h2>
          <IconButton
            onClick={handleClose}
            size="small"
            className="!text-gray-400 hover:!text-gray-600 hover:!bg-gray-100"
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </div>
      </DialogTitle>

      {/* Content */}
      <DialogContent sx={{ p: "24px !important", borderTop: "none" }}>
        <div className="flex flex-col gap-5">
          {/* Project */}
          <FormControl fullWidth size="small" error={!!errors.project}>
            <InputLabel id="project-label">
              Project <span className="text-red-500">*</span>
            </InputLabel>
            <Select
              labelId="project-label"
              value={form.project}
              label="Project *"
              onChange={(e) => handleChange("project", e.target.value)}
              sx={{ borderRadius: "8px" }}
            >
              {projects.map((p) => (
                <MenuItem key={p} value={p}>
                  {p}
                </MenuItem>
              ))}
            </Select>
            {errors.project && (
              <p className="text-xs text-red-500 mt-1">{errors.project}</p>
            )}
          </FormControl>

          {/* Task Name */}
          <TextField
            label={
              <>
                Task Name <span className="text-red-500">*</span>
              </>
            }
            placeholder="Task name here..."
            value={form.taskName}
            onChange={(e) => handleChange("taskName", e.target.value)}
            error={!!errors.taskName}
            helperText={errors.taskName}
            inputProps={{ maxLength: 120 }}
          />

          {/* Date + Hours row */}
          <div className="grid grid-cols-2 gap-4">
            <TextField
              label={
                <>
                  Date of Work <span className="text-red-500">*</span>
                </>
              }
              type="date"
              value={form.date}
              onChange={(e) => handleChange("date", e.target.value)}
              error={!!errors.date}
              helperText={errors.date}
              InputLabelProps={{ shrink: true }}
            />

            <TextField
              label={
                <>
                  Hours <span className="text-red-500">*</span>
                </>
              }
              type="number"
              value={form.hours === 0 ? "" : form.hours}
              onChange={(e) =>
                handleChange("hours", parseFloat(e.target.value) || 0)
              }
              error={errors.hours !== undefined}
              helperText={
                errors.hours !== undefined
                  ? "Hours must be greater than 0"
                  : ""
              }
              inputProps={{ min: 0, max: 24, step: 0.5 }}
              placeholder="0"
            />
          </div>

          {/* Note */}
          <TextField
            label="Note"
            placeholder="Write a note here..."
            value={form.note}
            onChange={(e) => handleChange("note", e.target.value)}
            multiline
            rows={3}
            inputProps={{ maxLength: 500 }}
          />
        </div>
      </DialogContent>

      {/* Actions */}
      <DialogActions sx={{ px: "24px", py: "16px", borderTop: "1px solid #F3F4F6", gap: "10px" }}>
        <Button
          variant={BUTTON_VARIANTS.OUTLINED}
          onClick={handleClose}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button
          variant={BUTTON_VARIANTS.PRIMARY}
          onClick={handleSubmit}
          isLoading={isSubmitting}
          type="submit"
        >
          {mode === "edit" ? "Save Changes" : "Add New Entry"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddEntryModal;
