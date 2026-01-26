import { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Card,
  CardContent,
  Stack,
  Button,
  Divider
} from "@mui/material";
import api from "../api/axios";
import Toast from "./Toast";

export default function TaskLogsModal({ open, task, onClose }) {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({
    open: false,
    message: "",
    severity: "success"
  });

  useEffect(() => {
    if (!open || !task) return;

    const fetchLogs = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/tasks/${task._id}/logs`);
        setLogs(res.data);
      } catch (err) {
        setToast({
          open: true,
          message:
            err.response?.data?.message ||
            "Failed to load task logs",
          severity: "error"
        });
      } finally {
        setLoading(false);
      }
    };

    fetchLogs();
  }, [open, task]);

  if (!task) return null;

  return (
    <>
      <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
        <DialogTitle>
          Work Logs – {task.title}
        </DialogTitle>

        <DialogContent dividers>
          {loading && <Typography>Loading logs...</Typography>}

          {!loading && logs.length === 0 && (
            <Typography color="text.secondary">
              No work logged yet.
            </Typography>
          )}

          <Stack spacing={2}>
            {logs.map((log) => (
              <Card key={log._id}>
                <CardContent>
                  <Stack spacing={1}>
                    <Typography fontWeight={600}>
                      {log.user?.username} – {log.hours}h
                    </Typography>

                    {log.comment && (
                      <Typography
                        variant="body2"
                        color="text.secondary"
                      >
                        {log.comment}
                      </Typography>
                    )}

                    <Divider />

                    <Typography variant="caption" color="text.secondary">
                      {new Date(log.createdAt).toLocaleString()}
                    </Typography>
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose}>Close</Button>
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
