import { useState, useEffect } from "react";
import {
  Modal,
  Box,
  Typography,
  TextField,
  Button,
  Divider,
  InputLabel,
  Select,
  MenuItem,
  type SelectChangeEvent,
} from "@mui/material";

type InputChangeEvent = React.ChangeEvent<
  HTMLInputElement | HTMLTextAreaElement
>;
type CombinedChangeEvent = InputChangeEvent | SelectChangeEvent;
interface ModalData {
  title: string;
  description: string;
  column: "backlog" | "inProgress" | "review" | "done";
  priority: "low" | "medium" | "high";
}

interface CustomModalProps {
  open: boolean;
  onClose: () => void;
  handleModalSubmit: (data: ModalData) => void;
  initialColumn?: "backlog" | "inProgress" | "review" | "done";
  lockStatus?: boolean;
}

const STATUS_META: Record<
  ModalData["column"],
  { label: string; dot: string; bg: string; fg: string }
> = {
  backlog: { label: "TO DO", dot: "#3b82f6", bg: "#eff6ff", fg: "#1d4ed8" },
  inProgress: { label: "IN PROGRESS", dot: "#f59e0b", bg: "#fffbeb", fg: "#b45309" },
  review: { label: "IN REVIEW", dot: "#8b5cf6", bg: "#f5f3ff", fg: "#6d28d9" },
  done: { label: "DONE", dot: "#10b981", bg: "#ecfdf5", fg: "#047857" },
};

const PRIORITY_META: Record<
  ModalData["priority"],
  { label: string; dot: string; bg: string; fg: string }
> = {
  low: { label: "Low", dot: "#22c55e", bg: "#f0fdf4", fg: "#166534" },
  medium: { label: "Medium", dot: "#f59e0b", bg: "#fffbeb", fg: "#92400e" },
  high: { label: "High", dot: "#ef4444", bg: "#fef2f2", fg: "#b91c1c" },
};

const AddTaskModel = ({
  open,
  onClose,
  handleModalSubmit,
  initialColumn = "backlog",
  lockStatus = false,
}: CustomModalProps) => {
  const [formData, setFormData] = useState<ModalData>({
    title: "",
    description: "",
    column: initialColumn,
    priority: "low",
  });

  // Reset form when modal opens or initialColumn changes
  useEffect(() => {
    if (open) {
      setFormData({
        title: "",
        description: "",
        column: initialColumn,
        priority: "low",
      });
    }
  }, [open, initialColumn]);
  const isFormValid = formData.title.trim() && formData.description.trim();
  const handleChange = (field: string) => (event: CombinedChangeEvent) => {
    const value = event.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
  };
  const handleSubmit = () => {
    if (formData.title.trim() && formData.description.trim()) {
      handleModalSubmit({
        ...formData,
        column: lockStatus ? initialColumn : formData.column,
      });
      setFormData({ title: "", description: "", column: initialColumn, priority: "low" });
      onClose();
    }
  };
  const handleCancel = () => {
    setFormData({ title: "", description: "", column: initialColumn, priority: "low" });
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={handleCancel}
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
    >
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: { xs: "calc(100vw - 32px)", sm: 420 },
          maxWidth: "92vw",
          bgcolor: "background.paper",
          boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
          maxHeight: "calc(100dvh - 32px)",
          overflowY: "auto",
          p: { xs: 2.5, sm: 4 },
          borderRadius: 3,
          outline: "none",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 2 }}>
          <Box sx={{ minWidth: 0 }}>
            <Typography id="modal-title" variant="h6" component="h2" sx={{ fontWeight: 800, color: "#0f172a" }}>
              Add task
            </Typography>
            <Typography variant="body2" sx={{ color: "#64748b", mt: 0.5 }}>
              Fill in the details below to create a new task.
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ my: 2.5 }} />

        <TextField
          fullWidth
          label="Title"
          value={formData.title}
          onChange={handleChange("title")}
          margin="normal"
          variant="outlined"
          size="small"
          required={true}
          sx={{
            mt: 0,
            "& .MuiOutlinedInput-root": { borderRadius: 2, bgcolor: "#f8fafc" },
          }}
        />

        <TextField
          fullWidth
          label="Description"
          value={formData.description}
          onChange={handleChange("description")}
          margin="normal"
          variant="outlined"
          multiline
          rows={3}
          size="small"
          required={true}
          sx={{
            "& .MuiOutlinedInput-root": { borderRadius: 2, bgcolor: "#f8fafc" },
          }}
        />

        <Box sx={{ display: "flex", gap: 2, mt: 2, flexDirection: { xs: "column", sm: "row" } }}>
          <Box sx={{ flex: 1 }}>
            <InputLabel id="column-select-label" sx={{ fontSize: "0.75rem", fontWeight: 600, mb: 0.5, color: "#64748b" }}>Status</InputLabel>
            <Select
              labelId="column-select-label"
              id="column-select"
              value={formData.column}
              onChange={handleChange("column")}
              fullWidth
              size="small"
              disabled={lockStatus}
              renderValue={(value) => {
                const meta = STATUS_META[value as ModalData["column"]];
                return (
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Box
                      sx={{
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        bgcolor: meta.dot,
                        flex: "0 0 auto",
                      }}
                    />
                    <Box
                      sx={{
                        px: 1,
                        py: 0.25,
                        borderRadius: 999,
                        bgcolor: meta.bg,
                        color: meta.fg,
                        fontSize: "0.8rem",
                        fontWeight: 800,
                        lineHeight: 1.25,
                      }}
                    >
                      {meta.label}
                    </Box>
                  </Box>
                );
              }}
              sx={{
                borderRadius: 2,
                bgcolor: "#f8fafc",
                "&.Mui-disabled": { opacity: 1 },
                "& .MuiSelect-select.Mui-disabled": { WebkitTextFillColor: "#0f172a" },
              }}
            >
              {(Object.keys(STATUS_META) as Array<ModalData["column"]>).map((key) => {
                const meta = STATUS_META[key];
                return (
                  <MenuItem key={key} value={key}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: meta.dot }} />
                      <Typography sx={{ fontWeight: 700, color: "#0f172a" }}>{meta.label}</Typography>
                    </Box>
                  </MenuItem>
                );
              })}
            </Select>
       
          </Box>
          <Box sx={{ flex: 1 }}>
            <InputLabel id="priority-select-label" sx={{ fontSize: "0.75rem", fontWeight: 600, mb: 0.5, color: "#64748b" }}>Priority</InputLabel>
            <Select
              labelId="priority-select-label"
              id="priority-select"
              value={formData.priority}
              onChange={handleChange("priority")}
              fullWidth
              size="small"
              renderValue={(value) => {
                const meta = PRIORITY_META[value as ModalData["priority"]];
                return (
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Box
                      sx={{
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        bgcolor: meta.dot,
                        flex: "0 0 auto",
                      }}
                    />
                    <Box
                      sx={{
                        px: 1,
                        py: 0.25,
                        borderRadius: 999,
                        bgcolor: meta.bg,
                        color: meta.fg,
                        fontSize: "0.8rem",
                        fontWeight: 800,
                        lineHeight: 1.25,
                      }}
                    >
                      {meta.label}
                    </Box>
                  </Box>
                );
              }}
              sx={{ borderRadius: 2, bgcolor: "#f8fafc" }}
            >
              {(Object.keys(PRIORITY_META) as Array<ModalData["priority"]>).map((key) => {
                const meta = PRIORITY_META[key];
                return (
                  <MenuItem key={key} value={key}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: meta.dot }} />
                      <Typography sx={{ fontWeight: 700, color: "#0f172a" }}>{meta.label}</Typography>
                    </Box>
                  </MenuItem>
                );
              })}
            </Select>
          </Box>
        </Box>

        <Box
          sx={{
            mt: 4,
            display: "flex",
            gap: 2,
            justifyContent: "flex-end",
            flexDirection: { xs: "column-reverse", sm: "row" },
          }}
        >
          <Button 
            variant="text" 
            onClick={handleCancel}
            sx={{ textTransform: "none", fontWeight: 700, color: "#64748b", width: { xs: "100%", sm: "auto" } }}
          >
            Cancel
          </Button>
          <Button
            disabled={!isFormValid}
            variant="contained"
            disableElevation
            onClick={handleSubmit}
            sx={{ 
                textTransform: "none", 
                fontWeight: 800, 
                borderRadius: 2,
                px: 3,
                bgcolor: "#2563eb",
                width: { xs: "100%", sm: "auto" },
                "&:hover": { bgcolor: "#1d4ed8" }
            }}
          >
            Create Task
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};

export default AddTaskModel;
