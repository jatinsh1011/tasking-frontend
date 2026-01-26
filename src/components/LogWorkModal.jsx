import { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Stack,
  Typography
} from "@mui/material";
import api from "../api/axios";
import Toast from "./Toast";

export default function LogWorkModal({ open, task, onClose, onSuccess }) {
  const [hours, setHours] = useState("");
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({
    open: false,
    message: "",
    severity: "success"
  });

  useEffect(() => {
    if (open) {
      setHours("");
      setComment("");
    }
  }, [open]);

  if (!task) return null;

  const remaining =
    task.estimatedHours - task.loggedHours;

  const handleSubmit = async () => {
    if (!hours || Number(hours) <= 0) {
      return setToast({
        open: true,
        message: "Enter valid hours",
        severity: "error"
      });
    }

    if (Number(hours) > remaining) {
      return setToast({
        open: true,
        message: `Max allowed: ${remaining} hours`,
        severity: "error"
      });
    }

    try {
      setLoading(true);

      await api.post(`/tasks/${task._id}/log`, {
        hours: Number(hours),
        comment
      });

      onSuccess();
      onClose();
    } catch (err) {
      setToast({
        open: true,
        message:
          err.response?.data?.message || "Failed to log work",
        severity: "error"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
        <DialogTitle>Log Work</DialogTitle>

        <DialogContent>
          <Stack spacing={2}>
            <Typography>
              Task: <b>{task.title}</b>
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Remaining: {remaining} hours
            </Typography>

            <TextField
              label="Hours"
              type="number"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              inputProps={{ min: 1, max: remaining }}
              fullWidth
            />

            <TextField
              label="Comment"
              multiline
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="What did you work on?"
              fullWidth
            />
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={loading}
          >
            Log Work
          </Button>
        </DialogActions>
      </Dialog>

      <Toast
        open={toast.open}
        message={toast.message}
        severity={toast.severity}
        onClose={() =>
          setToast({ ...toast, open: false })
        }
      />
    </>
  );
}
