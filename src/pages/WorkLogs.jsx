import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Stack,
  Box,
  Chip,
  Divider
} from "@mui/material";
import api from "../api/axios";
import Toast from "../components/Toast";

export default function WorkLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({
    open: false,
    message: "",
    severity: "success"
  });

  const fetchLogs = async () => {
    try {
      setLoading(true);
      const res = await api.get("/worklogs/my");
      setLogs(res.data);
    } catch (err) {
      setToast({
        open: true,
        message:
          err.response?.data?.message || "Failed to load work logs",
        severity: "error"
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  if (loading) {
    return <Typography>Loading work logs...</Typography>;
  }

  return (
    <>
      <Stack spacing={2}>
        <Typography variant="h5">My Work Logs</Typography>

        {logs.length === 0 && (
          <Typography color="text.secondary">
            No work logged yet.
          </Typography>
        )}

        {logs.map((log) => (
          <Card key={log._id}>
            <CardContent>
              <Stack spacing={1}>
                <Box display="flex" justifyContent="space-between">
                  <Typography fontWeight={600}>
                    {log.task?.title || "Deleted Task"}
                  </Typography>
                  <Chip
                    label={`${log.hours}h`}
                    color="primary"
                    size="small"
                  />
                </Box>

                {log.comment && (
                  <Typography variant="body2" color="text.secondary">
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
