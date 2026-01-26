import { useParams } from "react-router-dom";
import {
  Card,
  CardContent,
  Typography,
  Stack,
  Button
} from "@mui/material";

export default function TaskDetails() {
  const { id } = useParams();

  return (
    <Stack spacing={2}>
      <Typography variant="h5">Task Details</Typography>

      <Card>
        <CardContent>
          <Typography>Task ID: {id}</Typography>
          <Typography>Status: In Progress</Typography>
          <Typography>Assigned To: You</Typography>

          <Button sx={{ mt: 2 }} variant="contained">
            Log Work
          </Button>
        </CardContent>
      </Card>
    </Stack>
  );
}
