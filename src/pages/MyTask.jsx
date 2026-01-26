import { useEffect, useState } from "react";
import {
  Stack,
  Typography,
  Card,
  CardContent,
  Chip,
  Button,
  Box,
  LinearProgress,
} from "@mui/material";
import api from "../api/axios";
import Toast from "../components/Toast";
import LogWorkModal from "../components/LogWorkModal";

export default function MyTask() {
  const [tasks, setTasks] = useState([]);
  const [openLog, setOpenLog] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [toast, setToast] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showToast = (message, severity = "success") => {
    setToast({ open: true, message, severity });
  };

  const fetchMyTasks = async () => {
    try {
      const res = await api.get("/tasks/my");
      setTasks(res.data);
    } catch (err) {
      showToast("Failed to load tasks", "error");
    }
  };

  const getProgress = (task) => {
    if (!task.estimatedHours) return 0;
    return Math.min(
      Math.round((task.loggedHours / task.estimatedHours) * 100),
      100
    );
  };

  useEffect(() => {
    fetchMyTasks();
  }, []);

  return (
    <>
      <Stack spacing={2}>
        <Typography variant="h5">My Tasks</Typography>
        {tasks.length === 0 && (
          <Card>
            <CardContent>
              <Typography color="text.secondary" align="center">
                🎉 No tasks assigned to you yet
              </Typography>
            </CardContent>
          </Card>
        )}

        {tasks.map((task) => (
          <Card key={task._id}>
            <CardContent
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Box>
                <Typography fontWeight={600}>{task.title}</Typography>

                {task.description && (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      mt: 0.5,
                      maxWidth: 500,
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {task.description}
                  </Typography>
                )}

                <Box mt={1}>
                  <Box display="flex" gap={1} mb={0.5}>
                    <Chip
                      label={task.status}
                      size="small"
                      color={
                        task.status === "DONE"
                          ? "success"
                          : task.status === "IN_PROGRESS"
                          ? "primary"
                          : "default"
                      }
                    />
                    <Chip
                      label={task.priority}
                      size="small"
                      variant="outlined"
                    />
                  </Box>

                  <Typography variant="caption" color="text.secondary">
                    Estimated: {task.estimatedHours}h | Logged:{" "}
                    {task.loggedHours}h
                  </Typography>

                  <LinearProgress
                    variant="determinate"
                    value={getProgress(task)}
                    sx={{
                      mt: 0.5,
                      height: 6,
                      borderRadius: 4,
                    }}
                  />
                </Box>
              </Box>

              <Button
                variant="contained"
                disabled={task.status === "DONE"}
                onClick={() => {
                  setSelectedTask(task);
                  setOpenLog(true);
                }}
              >
                Log Work
              </Button>
            </CardContent>
          </Card>
        ))}
      </Stack>

      <LogWorkModal
        open={openLog}
        task={selectedTask}
        onClose={() => {
          setOpenLog(false);
          setSelectedTask(null);
        }}
        onSuccess={() => {
          showToast("Work logged successfully");
          fetchMyTasks();
        }}
      />

      <Toast
        open={toast.open}
        message={toast.message}
        severity={toast.severity}
        onClose={() => setToast({ ...toast, open: false })}
      />
    </>
  );
}
