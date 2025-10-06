/**
 * @license
 * Copyright 2025 Me. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at the root of this project.
 */
import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import NotFoundPage from './pages/NotFoundPage';
import EmployeeListPage from './pages/EmployeeListPage';
import AddEmployeePage from './pages/AddEmployeePage';
import EditEmployeePage from './pages/EditEmployeePage';
import SalaryStructurePage from './pages/SalaryStructurePage';
import PayrollPage from './pages/PayrollPage';
import AttendancePage from './pages/AttendancePage';
import LeaveApplicationPage from './pages/LeaveApplicationPage';
import LeaveManagementPage from './pages/LeaveManagementPage';
import ShiftManagementPage from './pages/ShiftManagementPage';
import AssignShiftPage from './pages/AssignShiftPage';
import AttendancePolicyPage from './pages/AttendancePolicyPage';
import ReportsPage from './pages/ReportsPage';
import ProtectedRoute from './routes/ProtectedRoute';
import dbClient from './services/dbClient';
import { useEffect } from 'react';

const App: React.FC = () => {
    useEffect(() => {
        // Connect to the database when the app starts
        dbClient.connect();

        // Disconnect from the database when the app unmounts
        return () => {
            dbClient.disconnect();
        };
    }, []);
    const ALL_ROLES = ['Admin', 'HR', 'Manager', 'Employee'];
    const ADMIN_HR = ['Admin', 'HR'];
    const ADMIN_HR_MANAGER = ['Admin', 'HR', 'Manager'];

    return (
        <Router>
            <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/" element={<Navigate to="/login" />} />

                {/* Routes accessible to all logged-in users */}
                <Route path="/dashboard/:userId" element={<ProtectedRoute allowedRoles={ALL_ROLES}><DashboardPage /></ProtectedRoute>} />
                <Route path="/attendance/:userId" element={<ProtectedRoute allowedRoles={ALL_ROLES}><AttendancePage /></ProtectedRoute>} />
                <Route path="/leave-application/:userId" element={<ProtectedRoute allowedRoles={ALL_ROLES}><LeaveApplicationPage /></ProtectedRoute>} />

                {/* Routes for Admin and HR */}
                <Route path="/employees" element={<ProtectedRoute allowedRoles={ADMIN_HR}><EmployeeListPage /></ProtectedRoute>} />
                <Route path="/employees/new" element={<ProtectedRoute allowedRoles={ADMIN_HR}><AddEmployeePage /></ProtectedRoute>} />
                <Route path="/employees/edit/:id" element={<ProtectedRoute allowedRoles={ADMIN_HR}><EditEmployeePage /></ProtectedRoute>} />
                <Route path="/salary-structure/:employeeId" element={<ProtectedRoute allowedRoles={ADMIN_HR}><SalaryStructurePage /></ProtectedRoute>} />
                <Route path="/payroll" element={<ProtectedRoute allowedRoles={ADMIN_HR}><PayrollPage /></ProtectedRoute>} />
                <Route path="/shift-management" element={<ProtectedRoute allowedRoles={ADMIN_HR}><ShiftManagementPage /></ProtectedRoute>} />
                <Route path="/assign-shift/:employeeId" element={<ProtectedRoute allowedRoles={ADMIN_HR}><AssignShiftPage /></ProtectedRoute>} />
                <Route path="/attendance-policy" element={<ProtectedRoute allowedRoles={ADMIN_HR}><AttendancePolicyPage /></ProtectedRoute>} />
                <Route path="/reports" element={<ProtectedRoute allowedRoles={ADMIN_HR}><ReportsPage /></ProtectedRoute>} />

                {/* Routes for Admin, HR, and Manager */}
                <Route path="/leave-management" element={<ProtectedRoute allowedRoles={ADMIN_HR_MANAGER}><LeaveManagementPage /></ProtectedRoute>} />

                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </Router>
    );
};

export default App;