import { useState } from "react";
import {
  Box,
  Typography,
  Avatar,
  Menu,
  MenuItem,
  IconButton
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function Topbar() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } finally {
      setUser(null);
      navigate("/login");
    }
  };

  return (
    <Box
      bgcolor="#fff"
      px={3}
      py={2}
      borderBottom="1px solid #e3e3e3"
      display="flex"
      justifyContent="flex-end"
      alignItems="center"
      gap={2}
    >
      <Typography>
        Welcome back{user?.username ? `, ${user.username}` : ""} 👋
      </Typography>

      <IconButton onClick={handleMenuOpen}>
        <Avatar sx={{ bgcolor: "primary.main" }}>
          {user?.username?.charAt(0).toUpperCase()}
        </Avatar>
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleMenuClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <MenuItem onClick={handleLogout}>
          Logout
        </MenuItem>
      </Menu>
    </Box>
  );
}
