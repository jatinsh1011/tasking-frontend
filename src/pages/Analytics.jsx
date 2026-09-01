import { useEffect, useState } from "react";
import {
  Stack,
  Typography,
  Card,
  CardContent,
  Grid,
  LinearProgress,
  Box,
  Divider
} from "@mui/material";
import Chart from "react-apexcharts";
import api from "../api/axios";

export default function Analytics() {
  const [summary, setSummary] = useState({
    totalUsers: 0,
    totalTasks: 0,
    totalLoggedHours: 0
  });

  const [taskStatus, setTaskStatus] = useState([]);
  const [workload, setWorkload] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAnalytics = async () => {
    try {
      const [summaryRes, statusRes, workloadRes] = await Promise.all([
        api.get("/analytics/summary"),
        api.get("/analytics/tasks/status"),
        api.get("/analytics/users/workload")
      ]);

      setSummary(summaryRes.data);

      const statusObj = statusRes.data;
      setTaskStatus([
        { label: "TODO", count: statusObj.TODO || 0 },
        { label: "IN_PROGRESS", count: statusObj.IN_PROGRESS || 0 },
        { label: "DONE", count: statusObj.DONE || 0 }
      ]);

      setWorkload(Array.isArray(workloadRes.data) ? workloadRes.data : []);
    } catch (err) {
      console.error("Failed to load analytics", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  if (loading) return <Typography>Loading analytics...</Typography>;

  /* ---------------- PIE CHART DATA ---------------- */

  const taskStatusChart = {
    series: taskStatus.map((s) => s.count),
    options: {
      labels: taskStatus.map((s) => s.label),
      legend: { position: "bottom" },
      dataLabels: { enabled: false }
    }
  };

  const workloadChart = {
    // Workload represents planned capacity; logged hours are shown below as
    // progress. This also avoids an empty pie before anyone logs work.
    series: workload.map((u) => u.estimatedHours),
    options: {
      labels: workload.map((u) => u.username),
      legend: { position: "bottom" },
      dataLabels: { enabled: false }
    }
  };

  return (
    <Stack spacing={3}>
      <Typography variant="h5" fontWeight={400}>
        Analytics Overview
      </Typography>

      {/* ================= SUMMARY ================= */}
      <Grid container spacing={2}>
        {[
          { label: "Total Users", value: summary.totalUsers },
          { label: "Total Tasks", value: summary.totalTasks },
          { label: "Total Logged Hours", value: summary.totalLoggedHours }
        ].map((item) => (
          <Grid item xs={12} md={4} key={item.label}>
            <Card sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography color="text.secondary">
                  {item.label}
                </Typography>
                <Typography variant="h4" fontWeight={600}>
                  {item.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* ================= CHARTS ================= */}
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Task Status Distribution
              </Typography>
              <Chart
                type="pie"
                series={taskStatusChart.series}
                options={taskStatusChart.options}
                height={280}
              />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Workload Distribution
              </Typography>
              {workloadChart.series.some((hours) => hours > 0) ? (
                <Chart
                  type="pie"
                  series={workloadChart.series}
                  options={workloadChart.options}
                  height={280}
                />
              ) : (
                <Box height={280} display="flex" alignItems="center" justifyContent="center">
                  <Typography color="text.secondary">No assigned task hours yet.</Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* ================= STATUS LIST ================= */}
      <Card sx={{ borderRadius: 3 }}>
        <CardContent>
          <Typography variant="h6">Task Status Summary</Typography>
          <Divider sx={{ my: 1 }} />

          {taskStatus.map((s) => (
            <Stack
              key={s.label}
              direction="row"
              justifyContent="space-between"
              sx={{ py: 0.5 }}
            >
              <Typography>{s.label}</Typography>
              <Typography fontWeight={600}>{s.count}</Typography>
            </Stack>
          ))}
        </CardContent>
      </Card>

      {/* ================= WORKLOAD LIST ================= */}
      <Card sx={{ borderRadius: 3 }}>
        <CardContent>
          <Typography variant="h6">User Workload</Typography>
          <Divider sx={{ my: 1 }} />

          {workload.map((u) => {
            const progress =
              u.estimatedHours === 0
                ? 0
                : Math.min(
                    Math.round((u.loggedHours / u.estimatedHours) * 100),
                    100
                  );

            return (
              <Box key={u.userId} sx={{ mb: 1.5 }}>
                <Typography fontSize={14}>
                  {u.username} ({u.role})
                </Typography>

                <LinearProgress
                  variant="determinate"
                  value={progress}
                  sx={{ height: 8, borderRadius: 4, my: 0.5 }}
                />

                <Typography variant="caption" color="text.secondary">
                  {u.loggedHours}h / {u.estimatedHours}h
                </Typography>
              </Box>
            );
          })}
        </CardContent>
      </Card>
    </Stack>
  );
}
