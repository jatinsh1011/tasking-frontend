import { useState } from "react";
import {
  Box,
  Card,
  Stack,
  TextField,
  Button,
  Typography,
  Divider,
  IconButton,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import Toast from "../components/Toast";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const [form, setForm] = useState({
    username: "",
    password: "",
    workspaceName: "",
  });

  const [isRegistering, setIsRegistering] = useState(false);

  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const response = await api.post(
        isRegistering ? "/auth/register-admin" : "/auth/login",
        isRegistering
          ? form
          : { username: form.username, password: form.password }
      );

      setToast({
        open: true,
        message: response.data.message || (isRegistering ? "Workspace created" : "Login successful"),
        severity: "success",
      });

      setUser(response.data.user);
      setTimeout(() => navigate("/"), 400);
    } catch (err) {
      setToast({
        open: true,
        message: err.response?.data?.message || "Login failed",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Box
        height="100vh"
        display="flex"
        sx={{
          background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
        }}
      >
        {/* LEFT BRANDING */}
        <Box
          flex={1}
          display={{ xs: "none", md: "flex" }}
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
          color="#fff"
          px={6}
        >
          <IconButton disableRipple>
            <img
              src="/icons/favicon.png"
              alt="Tasking Logo"
              style={{
                width: 150,
                height: 150,
                marginBottom: 10,
                borderRadius: 12,
              }}
            />
          </IconButton>
          <Typography variant="h3" fontWeight={700}>
            Tasking
          </Typography>

          <Typography mt={2} variant="h6" sx={{ opacity: 0.9 }}>
            Organize work. Track progress. Deliver faster.
          </Typography>
        </Box>

        {/* RIGHT LOGIN */}
        <Box
          flex={1}
          display="flex"
          justifyContent="center"
          alignItems="center"
        >
          <Card
            sx={{
              width: 380,
              p: 4,
              borderRadius: 4,
              boxShadow: "0px 20px 60px rgba(0,0,0,0.2)",
            }}
          >
            <Stack spacing={2}>
              <Typography variant="h5" fontWeight={600}>
                {isRegistering ? "Create your workspace" : "Welcome back 👋"}
              </Typography>

              <Typography variant="body2" color="text.secondary">
                {isRegistering
                  ? "Register as an admin and create a private Tasking workspace"
                  : "Login to continue to Tasking"}
              </Typography>

              <Divider />

              <TextField
                label="Username"
                name="username"
                value={form.username}
                onChange={handleChange}
                fullWidth
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              />

              {isRegistering && (
                <TextField
                  label="Workspace name (optional)"
                  name="workspaceName"
                  value={form.workspaceName}
                  onChange={handleChange}
                  fullWidth
                />
              )}

              <TextField
                label="Password"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                fullWidth
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                helperText={isRegistering ? "Use at least 8 characters" : undefined}
              />

              <Button
                variant="contained"
                size="large"
                onClick={handleSubmit}
                disabled={loading}
                sx={{
                  mt: 1,
                  borderRadius: 2,
                  py: 1.2,
                  fontWeight: 600,
                }}
              >
                {loading
                  ? (isRegistering ? "Creating workspace..." : "Logging in...")
                  : (isRegistering ? "Create admin workspace" : "Login")}
              </Button>

              <Button
                variant="text"
                onClick={() => setIsRegistering((value) => !value)}
                disabled={loading}
              >
                {isRegistering ? "Already have an account? Login" : "New here? Register as an admin"}
              </Button>

              <Typography
                textAlign="center"
                variant="caption"
                color="text.secondary"
              >
                Secure login • JWT + Cookies
              </Typography>
            </Stack>
          </Card>
        </Box>
      </Box>

      <Toast
        open={toast.open}
        message={toast.message}
        severity={toast.severity}
        onClose={() => setToast({ ...toast, open: false })}
      />
    </>
  );
}
