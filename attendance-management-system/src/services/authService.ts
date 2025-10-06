/**
 * @license
 * Copyright 2025 Me. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at the root of this project.
 */
import { v4 as uuidv4 } from 'uuid';

// Mock user data
const users = [
    { id: uuidv4(), username: 'admin', password: 'password', role: 'Admin' },
    { id: uuidv4(), username: 'hr', password: 'password', role: 'HR' },
    { id: uuidv4(), username: 'manager', password: 'password', role: 'Manager' },
    { id: uuidv4(), username: 'employee', password: 'password', role: 'Employee' },
];

export const authService = {
    login: (username, password, role) => {
        const user = users.find(
            (u) => u.username === username && u.password === password && u.role === role
        );
        if (user) {
            localStorage.setItem('user', JSON.stringify(user));
        }
        return user;
    },

    logout: () => {
        localStorage.removeItem('user');
    },

    getCurrentUser: () => {
        const userStr = localStorage.getItem('user');
        if (userStr) {
            return JSON.parse(userStr);
        }
        return null;
    },
};