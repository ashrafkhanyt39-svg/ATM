/**
 * @license
 * Copyright 2025 Me. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at the root of this project.
 */
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface ProtectedRouteProps {
    children: React.ReactElement;
    allowedRoles: string[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
    const { user } = useAuth();

    if (!user) {
        // User not logged in, redirect to login page
        return <Navigate to="/login" />;
    }

    if (!allowedRoles.includes(user.role)) {
        // User does not have the required role, redirect to a "not authorized" page or dashboard
        // For simplicity, we'll redirect to the dashboard.
        return <Navigate to={`/dashboard/${user.id}`} />;
    }

    return children;
};

export default ProtectedRoute;