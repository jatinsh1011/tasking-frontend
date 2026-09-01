import { useEffect, useState } from "react";
import {
  Stack,
  Typography,
  Card,
  CardContent,
  Chip,
  Button,
  Box,
  LinearProgress
} from "@mui/material";
import api from "../api/axios";
import Toast from "../components/Toast";
import CreateTaskModal from "../components/CreateTaskModal";
import EditTaskModal from "../components/EditTaskModal";
import TaskLogsModal from "../components/TaskLogsModal";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [openCreate, setOpenCreate] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openLogs, setOpenLogs] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  const [toast, setToast] = useState({
    open: false,
    message: "",
    severity: "success"
  });

  const showToast = (message, severity = "success") => {
    setToast({ open: true, message, severity });
  };

  const fetchTasks = async () => {
    try {
      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      showToast("Failed to load tasks", "error");
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      showToast("Task deleted");
      fetchTasks();
    } catch (err) {
      showToast("Failed to delete task", "error");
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
    fetchTasks();
  }, []);

  return (
    <>
      <Stack spacing={2}>
        <Box display="flex" justifyContent="space-between">
          <Typography variant="h5">Tasks</Typography>

          <Button variant="contained" onClick={() => setOpenCreate(true)}>
            Create Task
          </Button>
        </Box>

        {tasks.map((task) => (
          <Card key={task._id} className="task-management-card">
            <CardContent
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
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
                      overflow: "hidden"
                    }}
                  >
                    {task.description}
                  </Typography>
                )}

                <Typography variant="body2" color="text.secondary">
                  Assigned to: {task.assignee?.username}
                </Typography>

                <Box mt={1}>
                  <Box display="flex" gap={1} mb={0.5}>
                    <Chip label={task.status} size="small" />
                    <Chip label={task.priority} size="small" variant="outlined" />
                  </Box>

                  <Typography variant="caption" color="text.secondary">
                    Estimated: {task.estimatedHours}h | Logged: {task.loggedHours}h
                  </Typography>

                  <LinearProgress
                    variant="determinate"
                    value={getProgress(task)}
                    sx={{ mt: 0.5, height: 6, borderRadius: 4 }}
                  />
                </Box>
              </Box>

              <Box display="flex" gap={1} className="task-management-actions">
                <Button
                  size="small"
                  onClick={() => {
                    setSelectedTask(task);
                    setOpenLogs(true);
                  }}
                >
                  Logs
                </Button>

                <Button
                  variant="outlined"
                  onClick={() => {
                    setSelectedTask(task);
                    setOpenEdit(true);
                  }}
                >
                  Modify
                </Button>

                <Button color="error" onClick={() => handleDelete(task._id)}>
                  Delete
                </Button>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Stack>

      <CreateTaskModal
        open={openCreate}
        onClose={() => setOpenCreate(false)}
        onSuccess={fetchTasks}
      />

      <EditTaskModal
        open={openEdit}
        task={selectedTask}
        onClose={() => {
          setOpenEdit(false);
          setSelectedTask(null);
        }}
        onSuccess={fetchTasks}
      />

      <TaskLogsModal
        open={openLogs}
        task={selectedTask}
        onClose={() => {
          setOpenLogs(false);
          setSelectedTask(null);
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
