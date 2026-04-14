import { Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";
import ProtectedRoute from "./ProtectedRoute";
import Layout from "../components/layout/Layout";
import StudentDashboard from "../pages/dashboard/StudentDashboard";
import Register from "../pages/auth/Register";
import MyBookings from "../pages/bookings/MyBookings";
import AdminDashboard from "../pages/dashboard/AdminDashboard";
import TeacherDashboard from "../pages/dashboard/TeacherDashboard";
import Profile from "../pages/auth/Profile";

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* STUDENT ROUTES */}
            <Route element={<ProtectedRoute roles={['student']} />}>
                <Route element={<Layout />}>
                    <Route path="/student/dashboard" element={<StudentDashboard />} />
                    <Route path="/student/bookings" element={<MyBookings />} />
                    <Route path="/student/profile" element={<Profile />} />
                </Route>
            </Route>

            {/* TEACHER/ADMIN ROUTES */}
            <Route element={<ProtectedRoute roles={['admin', 'teacher']} />}>
                <Route element={<Layout />}>
                    <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
                    <Route path="/admin/dashboard" element={<AdminDashboard />} />
                    <Route path="/admin/profile" element={<Profile />} />
                    <Route path="/teacher/profile" element={<Profile />} />
                </Route>
            </Route>

        </Routes>
    );
}
