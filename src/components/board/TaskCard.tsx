import { Draggable } from "@hello-pangea/dnd";
import { Box, Card, CardContent, Typography } from "@mui/material";
import UpdateTaskModal from "../Models/UpdateTaskModal";
import { useCallback, useState } from "react";
import { Delete, Edit } from "@mui/icons-material";
import useUpadateTask from "../../hooks/useUpdateTask";
import DeleteTaskModal from "../Models/DeleteTaskModal";
import useDeleteTask from "../../hooks/useDeleteTask";

interface TaskCardProps {
  task: {
    id: string;
    title: string;
    description: string;
    column: "backlog" | "inProgress" | "review" | "done";
    priority?: "low" | "medium" | "high";
  };
  index: number;
}
const getDragHighlightColor = (header: string) => {
  const colors: { [key: string]: string } = {
    backlog: "#3b82f6",
    inProgress: "#f59e0b",
    review: "#8b5cf6",
    done: "#10b981",
  };
  return colors[header] || "#3b82f6";
};
export default function TaskCard({ task, index }: TaskCardProps) {
  const [openUpdateModel, setOpenUpdateModel] = useState(false);
  const [openDeleteModel, setOpenDeleteModel] = useState(false);
  const handleOpen = () => setOpenUpdateModel(true);
  const handleClose = () => setOpenUpdateModel(false);
  const handleOpenDeleteModel = () => setOpenDeleteModel(true);
  const handleCloseDeleteModel = () => setOpenDeleteModel(false);

  const { mutate: updateTask } = useUpadateTask();
  const { mutate: deleteTask } = useDeleteTask();
  const handleModalSubmit = useCallback(
    (data: any) => {
      const prevColumn = task.column;
      updateTask({
        body: { id: task.id, ...data },
        prevColumn,
        invalidateQueryTriger: true,
      });
    },
    [task, updateTask]
  );
  return (
    <>
      <Draggable draggableId={String(task.id)} index={index}>
        {(provided, snapshot) => (
          <Card
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            elevation={0}
            sx={{
              mb: 1.5,
              bgcolor: "white",
              borderRadius: 2,
              border: "1px solid",
              borderColor: snapshot.isDragging ? getDragHighlightColor(task.column) : "#e5e7eb",
              boxShadow: snapshot.isDragging ? "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)" : "none",
              transition: "border-color 0.2s ease, box-shadow 0.2s ease",
              "&:hover": {
                borderColor: "#cbd5e1",
                boxShadow: "0 2px 4px rgba(0,0,0,0.04)",
                "& .action-buttons": {
                  opacity: 1,
                }
              },
            }}
          >
            <CardContent
              sx={{
                display: "flex",
                flexDirection: "column",
                width: "100%",
                p: 2,
                "&:last-child": { pb: 2 },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 1,
                }}
              >
                <Box
                  sx={{
                    px: 1,
                    py: 0.25,
                    bgcolor: task.priority === "high" ? "#fee2e2" : task.priority === "medium" ? "#fef3c7" : "#f0fdf4",
                    color: task.priority === "high" ? "#ef4444" : task.priority === "medium" ? "#f59e0b" : "#22c55e",
                    borderRadius: 1,
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.5px"
                  }}
                >
                  {task.priority || "Low"}
                </Box>

                <Box
                  className="action-buttons"
                  sx={{
                    display: "flex",
                    gap: 0.5,
                    opacity: { xs: 1, sm: 0 },
                    transition: "opacity 0.2s",
                  }}
                >
                  <Box
                    onClick={(e) => { e.stopPropagation(); handleOpen(); }}
                    sx={{
                      cursor: "pointer",
                      p: 0.4,
                      borderRadius: 1,
                      color: "#94a3b8",
                      display: "flex",
                      alignItems: "center",
                      "&:hover": { color: "#3b82f6", bgcolor: "#eff6ff" },
                    }}
                  >
                    <Edit sx={{ fontSize: 16 }} />
                  </Box>
                  <Box
                    onClick={(e) => { e.stopPropagation(); handleOpenDeleteModel(); }}
                    sx={{
                      cursor: "pointer",
                      p: 0.4,
                      borderRadius: 1,
                      color: "#94a3b8",
                      display: "flex",
                      alignItems: "center",
                      "&:hover": { color: "#ef4444", bgcolor: "#fef2f2" },
                    }}
                  >
                    <Delete sx={{ fontSize: 16 }} />
                  </Box>
                </Box>
              </Box>

              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: "0.95rem",
                  fontFamily: "'Inter', 'Roboto', sans-serif",
                  color: "#1e293b",
                  mb: 0.5,
                  lineHeight: 1.4,
                  wordBreak: "break-word"
                }}
              >
                {task.title}
              </Typography>

              <Typography
                sx={{
                  fontSize: "0.8rem",
                  color: "#64748b",
                  mb: 2,
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  wordBreak: "break-word"
                }}
              >
                {task.description}
              </Typography>


            </CardContent>
          </Card>
        )}
      </Draggable>
      {openUpdateModel && (
        <UpdateTaskModal
          open={openUpdateModel}
          onClose={() => handleClose()}
          handleModalSubmit={handleModalSubmit}
          task={task}
        />
      )}
      {openDeleteModel && (
        <DeleteTaskModal
          open={openDeleteModel}
          onClose={() => handleCloseDeleteModel()}
          handleDelete={() => deleteTask({ id: task.id, column: task.column })}
          task={task}
        />
      )}
    </>
  );
}
