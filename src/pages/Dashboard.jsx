import { useEffect, useState } from "react";
import { Card, CardContent, Typography } from "@mui/material";
import Chart from "react-apexcharts";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Dashboard() {
  const navigate = useNavigate();
  const [chartData, setChartData] = useState({
    series: [],
    labels: []
  });

  useEffect(() => {
    api.get("/dashboard/my-tasks-status").then((res) => {
      const data = res.data;

      setChartData({
        series: [
          data.TODO,
          data.IN_PROGRESS,
          data.DONE
        ],
        labels: ["TODO", "IN_PROGRESS", "DONE"]
      });
    });
  }, []);

  const options = {
    labels: chartData.labels,
    legend: {
      position: "bottom"
    },
    plotOptions: {
      pie: {
        donut: {
          size: "65%"
        }
      }
    },
    dataLabels: {
      enabled: true
    },
    chart: {
      events: {
        dataPointSelection: (event, chartContext, config) => {
          const status = chartData.labels[config.dataPointIndex];
          navigate(`/tasks`);
        }
      }
    }
  };

  return (
    <Card sx={{}}>
      <CardContent>
        <Typography variant="h6" mb={2}>
          My Tasks Overview
        </Typography>

        <Chart
          options={options}
          series={chartData.series}
          type="donut"
          height={500}
        />
      </CardContent>
    </Card>
  );
}
