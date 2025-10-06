/**
 * @license
 * Copyright 2025 Me. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at the root of this project.
 */
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const DashboardPage: React.FC = () => {
    const { userId } = useParams<{ userId: string }>();
    const { user } = useAuth();

    return (
        <div>
            <h2>Dashboard</h2>
            <p>Welcome, {user?.username}!</p>
            <nav>
                <ul>
                    <li><Link to={`/attendance/${userId}`}>My Attendance</Link></li>
                    <li><Link to={`/leave-application/${userId}`}>Apply for Leave</Link></li>

                    {/* Links for Manager, HR, and Admin */}
                    {(user?.role === 'Manager' || user?.role === 'HR' || user?.role === 'Admin') && (
                        <li><Link to="/leave-management">Leave Management</Link></li>
                    )}

                    {/* Links for HR and Admin */}
                    {(user?.role === 'HR' || user?.role === 'Admin') && (
                        <>
                            <li><Link to="/employees">Employee Management</Link></li>
                            <li><Link to="/payroll">Payroll</Link></li>
                            <li><Link to="/shift-management">Shift Management</Link></li>
                            <li><Link to="/attendance-policy">Attendance Policy</Link></li>
                            <li><Link to="/reports">Reports</Link></li>
                        </>
                    )}
                </ul>
            </nav>
        </div>
    );
};

export default DashboardPage;