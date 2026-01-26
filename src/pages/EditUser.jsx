import { useEffect, useState } from "react";
import {
  Stack,
  Typography,
  TextField,
  Button,
  MenuItem,
  Card,
  CardContent
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    role: ""
  });

  const fetchUser = async () => {
    const res = await api.get("/users");
    const user = res.data.find((u) => u._id === id);

    if (user) {
      setForm({
        username: user.username,
        role: user.role
      });
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    await api.put(`/users/${id}`, form);
    navigate("/create-user");
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <Card sx={{ maxWidth: 500 }}>
      <CardContent>
        <Stack spacing={2}>
          <Typography variant="h5">Modify User</Typography>

          <TextField
            label="Username"
            name="username"
            value={form.username}
            onChange={handleChange}
            fullWidth
          />

          <TextField
            select
            label="Role"
            name="role"
            value={form.role}
            onChange={handleChange}
            fullWidth
          >
            <MenuItem value="USER">User</MenuItem>
            <MenuItem value="MANAGER">Manager</MenuItem>
          </TextField>

          <Button variant="contained" onClick={handleSubmit}>
            Save Changes
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
