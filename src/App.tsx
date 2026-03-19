import { useEffect, useState } from "react";
import Board from "./components/board/board";
import {
  Box,
  TextField,
  Button,
  InputAdornment,
  Typography,
} from "@mui/material";
import {
  Search as SearchIcon,
  ViewKanban as ViewKanbanIcon,
} from "@mui/icons-material";
import AddTaskModel from "./components/Models/AddTaskModel";
import usePostTask from "./hooks/usePostTask";
import { useTaskStore } from "./store/taskStore";

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

export default function App() {
  const [openModel, setOpenModel] = useState(false);

  // Use Zustand store
  const searchQuery = useTaskStore((state) => state.searchQuery);
  const setSearchQuery = useTaskStore((state) => state.setSearchQuery);
  const setDebouncedSearchQuery = useTaskStore(
    (state) => state.setDebouncedSearchQuery,
  );

  const { mutate: postTask } = usePostTask();
  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  // Update debounced search query in store
  useEffect(() => {
    setDebouncedSearchQuery(debouncedSearchQuery);
  }, [debouncedSearchQuery, setDebouncedSearchQuery]);

  const handleOpen = () => setOpenModel(true);
  const handleClose = () => setOpenModel(false);

  const handleModalSubmit = (data: any) => {
    const column = data.column as keyof ReturnType<
      typeof useTaskStore.getState
    >["columns"];
    const existing = useTaskStore.getState().columns[column]?.items ?? [];
    const lastPos = existing.reduce<number>(
      (max, t: any) => Math.max(max, Number(t?.position ?? 0)),
      0,
    );
    const position = Math.max(lastPos > 0 ? lastPos + 1000 : 1000, Date.now());

    postTask({ ...data, position });
  };

  return (
    <>
      <Box
        sx={{
          minHeight: "100vh",
          bgcolor: "#ffffff",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2,
            px: { xs: 2, sm: 3, md: 4 },
            py: { xs: 1.5, sm: 2 },
            borderBottom: "1px solid #eaebec",
          }}
        >
          {/* Logo Area */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box
              sx={{
                width: 36,
                height: 36,
                bgcolor: "#2563eb",
                borderRadius: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ViewKanbanIcon sx={{ color: "white", fontSize: 22 }} />
            </Box>
            <Box>
              <Typography
                sx={{
                  fontWeight: 800,
                  fontSize: "1.1rem",
                  letterSpacing: "1px",
                  color: "#172b4d",
                }}
              >
                KANBAN BOARD
              </Typography>
            </Box>
          </Box>

          {/* Search & Actions Area */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              width: { xs: "100%", sm: "auto" },
              flexWrap: "wrap",
              justifyContent: { xs: "flex-start", sm: "flex-end" },
            }}
          >
            <TextField
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              variant="outlined"
              size="small"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: "#a5adba", fontSize: 20 }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                width: { xs: "100%", sm: 260, md: 320 },
                "& .MuiOutlinedInput-root": {
                  bgcolor: "#f4f5f7",
                  borderRadius: 2,
                  "& fieldset": { border: "none" },
                  "&:hover fieldset": { border: "none" },
                  "&.Mui-focused fieldset": {
                    border: "2px solid #2563eb",
                  },
                },
                "& .MuiInputBase-input": {
                  py: 1.25,
                  fontSize: "0.9rem",
                  color: "#172b4d",
                  "&::placeholder": {
                    color: "#a5adba",
                    opacity: 1,
                  },
                },
              }}
            />
            <Button
              onClick={handleOpen}
              variant="contained"
              disableElevation
              sx={{
                bgcolor: "#2563eb",
                textTransform: "none",
                fontWeight: 600,
                borderRadius: 2,
                px: { xs: 2.5, sm: 3 },
                py: 1,
                width: { xs: "100%", sm: "auto" },
                "&:hover": { bgcolor: "#1d4ed8" },
              }}
            >
              + Add Task
            </Button>
          </Box>
        </Box>

        {/* Board Area */}
        <Box sx={{ p: { xs: 2, sm: 3, md: 4 }, flex: 1, overflowX: "auto" }}>
          <Board />
        </Box>
      </Box>

      <AddTaskModel
        open={openModel}
        onClose={handleClose}
        handleModalSubmit={handleModalSubmit}
      />
    </>
  );
}
