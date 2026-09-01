import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function Layout() {
  return (
    <Box display="flex" height="100vh" bgcolor="background.default" className="app-layout">
      <Sidebar />
      <Box flex={1} display="flex" flexDirection="column" className="app-main-area">
        <Topbar />
        <Box p={3} overflow="auto" className="app-page-content" style={{ width: "100%", height: "100%" }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
