import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function Layout() {
  return (
    <Box display="flex" height="100vh" bgcolor="background.default">
      <Sidebar />
      <Box flex={1} display="flex" flexDirection="column">
        <Topbar />
        <Box p={3} overflow="auto" style={{ width: "100%", height: "100%" }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
