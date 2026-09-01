import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  IconButton,
} from "@mui/material";
import {
  Dashboard,
  Assignment,
  AccessTime,
  Group,
  BarChart,
  AddTask,
  PersonAdd,
} from "@mui/icons-material";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const { user } = useAuth();
  const userRole = user?.role.toLowerCase();
  const isActive = (path) => location.pathname === path;

  const menuItem = (label, icon, path) => (
    <ListItemButton
      onClick={() => navigate(path)}
      selected={isActive(path)}
      sx={{ borderRadius: 2, mb: 0.5 }}
    >
      <ListItemIcon sx={{ minWidth: 36 }}>{icon}</ListItemIcon>
      <ListItemText primary={label} />
    </ListItemButton>
  );

  return (
    <Box
      width={260}
      height="100vh"
      sx={{
        overflow: "auto",
      }}
      bgcolor="#fff"
      p={2}
      borderRight="1px solid #e3e3e3"
      className="app-sidebar"
    >
      <IconButton disableRipple>
        <img
          src="/icons/sidebar.png"
          alt="Tasking Logo"
          style={{ width: 150, height: 40 }}
        />
      </IconButton>

      <Divider sx={{ my: 2 }} />
      {/* USER */}
      <List>
        {menuItem("Dashboard", <Dashboard />, "/dashboard")}
        {menuItem("My Tasks", <Assignment />, "/tasks")}
        {menuItem("Work Logs", <AccessTime />, "/work-logs")}
      </List>

      <Divider sx={{ my: 2 }} />

      {/* ACTIONS */}
      <List>
        {(userRole === "manager" || userRole === "admin") &&
          menuItem("Task", <AddTask />, "/create-task")}

        {userRole === "admin" &&
          menuItem("User", <PersonAdd />, "/create-user")}
      </List>

      {(userRole === "manager" || userRole === "admin") && (
        <>
          <Divider sx={{ my: 2 }} />

          {/* MANAGEMENT */}
          <List>{menuItem("Analytics", <BarChart />, "/analytics")}</List>
        </>
      )}
    </Box>
  );
}
