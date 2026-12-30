import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './layouts/AppShell';
import { CheckInPage } from './pages/CheckInPage';
import { LecturerDashboardPage } from './pages/LecturerDashboardPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import type { UserRole } from './types/attendance';

export default function App() {
  const [role, setRole] = useState<UserRole>('student');

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell role={role} onRoleChange={setRole} />}>
          <Route index element={<Navigate to="/check-in" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/check-in" element={<CheckInPage />} />
          <Route path="/dashboard" element={<LecturerDashboardPage />} />
          <Route path="*" element={<Navigate to="/check-in" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
