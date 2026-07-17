import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";

import AdminDashboard from "./pages/admin/AdminDashboard";
import FacultyDashboard from "./pages/faculty/FacultyDashboard";
import StudentDashboard from "./pages/student/StudentDashboard";

function RoutesFile() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/admin" element={<AdminDashboard />} />
<Route path="/faculty" element={<FacultyDashboard />} />
<Route path="/student" element={<StudentDashboard />} />

    </Routes>
  );
}

export default RoutesFile;