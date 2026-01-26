import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import TaskDetails from "./pages/TaskDetails";
import WorkLogs from "./pages/WorkLogs";
import Analytics from "./pages/Analytics";
import Layout from "./components/Layout";
import MyTask from "./pages/MyTask";
import ProtectedRoute from "./components/ProtectedRoute";
import Users from "./pages/Users";
import EditUser from "./pages/EditUser";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/" element={<MyTask />} />
          <Route path="/tasks" element={<MyTask />} />
          <Route path="/tasks/:id" element={<TaskDetails />} />
          <Route path="/work-logs" element={<WorkLogs />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/create-task" element={<Tasks />} />
          <Route path="/users/:id/edit" element={<EditUser />} />
          <Route path="/create-user" element={<Users />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
