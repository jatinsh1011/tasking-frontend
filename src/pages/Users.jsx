import { useEffect, useState } from "react";
import {
  Stack,
  Typography,
  Button,
  Card,
  CardContent,
  Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import Toast from "../components/Toast";
import CreateUserModal from "../components/CreateUserModal";
import EditUserModal from "../components/EditUserModal";

export default function Users() {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [openCreate, setOpenCreate] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [toast, setToast] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showToast = (message, severity = "success") => {
    setToast({ open: true, message, severity });
  };

  const fetchUsers = async () => {
    const start = performance.now(); // ⏱️ start time
  
    try {
      const res = await api.get("/users");
  
      const end = performance.now(); // ⏱️ end time
  
      console.log(
        `Fetch users took ${(end - start).toFixed(2)} ms`
      );
  
      setUsers(res.data);
    } catch (err) {
      showToast(
        err.response?.data?.message || "Failed to load users",
        "error"
      );
    }
  };
  
  const handleDelete = async (id) => {
    try {
      await api.delete(`/users/${id}`);
      showToast("User deleted successfully");
      fetchUsers();
    } catch (err) {
      showToast(
        err.response?.data?.message || "Failed to delete user",
        "error"
      );
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <>
      <Stack spacing={2}>
        <Box display="flex" justifyContent="space-between">
          <Typography variant="h5">Users</Typography>

          <Button variant="contained" onClick={() => setOpenCreate(true)}>
            Create User
          </Button>
        </Box>

        {users.map((user) => (
          <Card key={user._id}>
            <CardContent
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Box>
                <Typography>{user.username}</Typography>
                <Typography color="text.secondary">{user.role}</Typography>
              </Box>

              {user.role != "ADMIN" && (
                <Box display="flex" gap={1}>
                  <Button
                    variant="outlined"
                    onClick={() => {
                      setSelectedUser(user);
                      setOpenEdit(true);
                    }}
                  >
                    Modify
                  </Button>

                  <Button color="error" onClick={() => handleDelete(user._id)}>
                    Delete
                  </Button>
                </Box>
              )}
            </CardContent>
          </Card>
        ))}
      </Stack>

      <CreateUserModal
        open={openCreate}
        onClose={() => setOpenCreate(false)}
        onSuccess={() => {
          showToast("User created successfully");
          fetchUsers();
        }}
      />

      <EditUserModal
        open={openEdit}
        user={selectedUser}
        onClose={() => {
          setOpenEdit(false);
          setSelectedUser(null);
        }}
        onSuccess={() => {
          showToast("User updated successfully");
          fetchUsers();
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
