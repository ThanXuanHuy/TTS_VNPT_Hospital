import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/public/Login";
import Dashboard from "../pages/admin/Dashboard";
import Doctors from "../pages/admin/Doctors";
import AdminLayout from "../layouts/AdminLayout";
import ProtectAuth from "./ProtectAuth";
import Appointments from "../pages/admin/Appointments";
import Patients from "../pages/admin/Patients";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<Login />} />

        {/* Protected */}
        <Route element={<ProtectAuth />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="doctors" element={<Doctors />} />
            <Route path="appointments" element={<Appointments />} />
            <Route path="patients" element={<Patients />} />
          </Route>
        </Route>

        {/* Default */}
        <Route path="/" element={<Navigate to="/admin" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
