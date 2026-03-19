import { Droppable } from "@hello-pangea/dnd";
import TaskCard from "./TaskCard";
import { Typography, Box, Button } from "@mui/material";
import { useRef, useEffect } from "react";

interface ColumnProps {
  items: Array<any>;
  columnHeader: string;
  serverData: any;
  columnId: string;
  onAddTask: () => void;
}

const getDotColor = (header: string) => {
  const colors: { [key: string]: string } = {
    backlog: "#3b82f6", // Blue
    inProgress: "#f59e0b", // Orange
    review: "#8b5cf6", // Purple
    done: "#10b981", // Green
  };
  return colors[header] || "#6b778c";
};

const getDisplayName = (header: string) => {
  const names: { [key: string]: string } = {
    backlog: "TO DO",
    inProgress: "IN PROGRESS",
    review: "IN REVIEW",
    done: "DONE",
  };
  return names[header] || header;
};

export default function Column({
  columnHeader,
  items,
  serverData,
  onAddTask,
}: ColumnProps) {
  const loaderRef = useRef<HTMLDivElement | null>(null);

  // ✅ Intersection Observer setup
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && serverData.hasNextPage) {
          serverData.fetchNextPage();
        }
      },
      { threshold: 1.0 }
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [serverData.hasNextPage]);

  
  return (
    <Box
      sx={{
        flex: 1,
        minWidth: { xs: 260, sm: 280 },
        display: "flex",
        flexDirection: "column",
        bgcolor: "#f4f5f7",
        borderRadius: 3,
        maxHeight: { xs: "calc(100dvh - 160px)", sm: "calc(100vh - 120px)" },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          p: 2,
          pb: 1.5,
        }}
      >
        <Box
          sx={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            bgcolor: getDotColor(columnHeader),
            mr: 1.5,
          }}
        />
        <Typography
          sx={{
            fontWeight: 700,
            fontSize: "0.85rem",
            fontFamily: "'Inter', 'Roboto', sans-serif",
            color: "#4b5563",
            letterSpacing: "0.5px",
          }}
        >
          {getDisplayName(columnHeader)}
        </Typography>
        <Box
          sx={{
            ml: 1.5,
            bgcolor: "#e5e7eb",
            color: "#4b5563",
            px: 1,
            py: 0.2,
            borderRadius: 4,
            fontSize: "0.75rem",
            fontWeight: 700,
          }}
        >
          {items.length}
        </Box>
      </Box>

      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          p: 1.5,
          pt: 0,
          "&::-webkit-scrollbar": { width: 6 },
          "&::-webkit-scrollbar-thumb": {
            bgcolor: "#cbd5e1",
            borderRadius: 3,
          },
        }}
      >
        <Droppable droppableId={columnHeader}>
          {(provided, snapshot) => (
            <Box
              ref={provided.innerRef}
              {...provided.droppableProps}
              sx={{
                minHeight: 100,
                borderRadius: 2,
                transition: "background-color 0.2s ease",
                bgcolor: snapshot.isDraggingOver ? "#e2e8f0" : "transparent",
              }}
            >
              {items?.map((quote: any, index: number) => (
                <TaskCard key={quote.id} task={quote} index={index} />
              ))}

              {provided.placeholder}

              {/* ✅ Observer target */}
              <Box ref={loaderRef} sx={{ height: 20, mt: 1, textAlign: "center", fontSize: "0.8rem", color: "#94a3b8" }}>
                {serverData.isFetchingNextPage
                  ? "Loading more..."
                  : !serverData.hasNextPage && items?.length > 0
                  ? ""
                  : ""}
              </Box>
            </Box>
          )}
        </Droppable>
      </Box>

      <Box sx={{ p: 1.5, pt: 0 }}>
        <Button
          fullWidth
          onClick={onAddTask}
          sx={{
            py: 1,
            textTransform: "none",
            color: "#64748b",
            fontSize: "0.85rem",
            fontWeight: 600,
            border: "1px dashed #cbd5e1",
            borderRadius: 2,
            "&:hover": {
              bgcolor: "#f1f5f9",
              borderColor: "#94a3b8",
            },
          }}
        >
          + Add Task
        </Button>
      </Box>
    </Box>
  );
}
