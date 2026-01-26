import { Card, CardContent, Typography, Box } from "@mui/material";
import Chart from "react-apexcharts";

export default function DashboardCard({ title, value, total }) {
  const series = [value, Math.max(total - value, 0)];

  const options = {
    chart: {
      type: "pie"
    },
    labels: ["Used", "Remaining"],
    colors: ["#4F46E5", "#E5E7EB"],
    legend: {
      show: false
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      width: 0
    }
  };

  return (
    <Card sx={{height: '100%'}}>
      <CardContent sx={{height: '100%'}}>
        <Typography color="text.secondary" gutterBottom>
          {title}
        </Typography>

        <Box sx={{height: '100%'}} display="flex" alignItems="center" justifyContent="space-between">
          <Typography variant="h5">{value}</Typography>

          <Chart
            options={options}
            series={series}
            type="pie"
            width={0}
            height={200}
          />
        </Box>
      </CardContent>
    </Card>
  );
}
