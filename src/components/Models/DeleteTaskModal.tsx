import { Modal, Box, Typography, Button, Divider } from "@mui/material";

interface Task {
  id: string;
  title: string;
  description: string;
  column: "backlog" | "inProgress" | "review" | "done";
}

interface DeleteTaskModalProps {
  open: boolean;
  onClose: () => void;
  handleDelete: () => void;
  task: Task | null;
}

const DeleteTaskModal = ({
  open,
  onClose,
  handleDelete,
  task,
}: DeleteTaskModalProps) => {
  const handleConfirmDelete = () => {
    handleDelete();
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="delete-modal-title"
      aria-describedby="delete-modal-description"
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
        <Typography
          id="delete-modal-title"
          variant="h6"
          component="h2"
          sx={{ fontWeight: 800, color: "#0f172a" }}
        >
          Delete task
        </Typography>
        <Typography variant="body2" sx={{ color: "#64748b", mt: 0.5 }}>
          This action can’t be undone.
        </Typography>

        <Divider sx={{ my: 2.5 }} />

        <Typography
          id="delete-modal-description"
          variant="body1"
          sx={{ mb: 3, color: "#334155" }}
        >
          Are you sure you want to delete <strong>"{task?.title}"</strong>? This
          action cannot be undone.
        </Typography>

        <Box
          sx={{
            display: "flex",
            gap: 2,
            justifyContent: "flex-end",
            flexDirection: { xs: "column-reverse", sm: "row" },
          }}
        >
          <Button
            variant="outlined"
            onClick={onClose}
            sx={{ width: { xs: "100%", sm: "auto" }, textTransform: "none", fontWeight: 700 }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            color="error"
            onClick={handleConfirmDelete}
            sx={{ width: { xs: "100%", sm: "auto" }, textTransform: "none", fontWeight: 800 }}
          >
            Delete
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};

export default DeleteTaskModal;
