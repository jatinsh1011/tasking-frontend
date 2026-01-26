import { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  MenuItem,
  Stack,
  IconButton
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import api from "../api/axios";
import Toast from "./Toast";

export default function CreateTaskModal({ open, onClose, onSuccess }) {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "MEDIUM",
    assignee: "",
    estimatedHours: ""
  });

  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({
    open: false,
    message: "",
    severity: "success"
  });

  useEffect(() => {
    if (open) {
      api.get("/users").then((res) => setUsers(res.data));
    }
  }, [open]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.estimatedHours || Number(form.estimatedHours) <= 0) {
      return setToast({
        open: true,
        message: "Estimated hours must be greater than 0",
        severity: "error"
      });
    }

    try {
      setLoading(true);

      const res = await api.post("/tasks", {
        ...form,
        estimatedHours: Number(form.estimatedHours)
      });

      setToast({
        open: true,
        message: res.data?.message || "Task created successfully",
        severity: "success"
      });

      onSuccess();
      onClose();

      setForm({
        title: "",
        description: "",
        priority: "MEDIUM",
        assignee: "",
        estimatedHours: ""
      });
    } catch (err) {
      setToast({
        open: true,
        message:
          err.response?.data?.message || "Failed to create task",
        severity: "error"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
        <DialogTitle>
          Create Task
          <IconButton onClick={onClose} sx={{ float: "right" }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent>
          <Stack spacing={2}>
            <TextField
              label="Title"
              name="title"
              value={form.title}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              label="Description"
              name="description"
              multiline
              rows={3}
              value={form.description}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              select
              label="Priority"
              name="priority"
              value={form.priority}
              onChange={handleChange}
              fullWidth
            >
              <MenuItem value="LOW">Low</MenuItem>
              <MenuItem value="MEDIUM">Medium</MenuItem>
              <MenuItem value="HIGH">High</MenuItem>
            </TextField>

            <TextField
              label="Estimated Hours"
              name="estimatedHours"
              type="number"
              value={form.estimatedHours}
              onChange={handleChange}
              fullWidth
              inputProps={{ min: 1 }}
            />

            <TextField
              select
              label="Assignee"
              name="assignee"
              value={form.assignee}
              onChange={handleChange}
              fullWidth
            >
              {users.map((u) => (
                <MenuItem key={u._id} value={u._id}>
                  {u.username} ({u.role})
                </MenuItem>
              ))}
            </TextField>
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "Creating..." : "Create"}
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
