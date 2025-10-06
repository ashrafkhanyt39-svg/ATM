/**
 * @license
 * Copyright 2025 Me. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at the root of this project.
 */
import { v4 as uuidv4 } from 'uuid';
import { Employee } from '../types/types';

// Mock data
let employees: Employee[] = [
    {
        id: uuidv4(),
        name: 'John Doe',
        email: 'john.doe@example.com',
        department: { id: 'd1', name: 'Engineering' },
        designation: { id: 'des1', name: 'Software Engineer' },
        role: { id: 'r4', name: 'Employee' },
    },
    {
        id: uuidv4(),
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        department: { id: 'd2', name: 'Human Resources' },
        designation: { id: 'des2', name: 'HR Manager' },
        role: { id: 'r2', name: 'HR' },
    },
];

export const employeeService = {
    getEmployees: (): Employee[] => {
        return employees;
    },
    getEmployeeById: (id: string): Employee | undefined => {
        return employees.find((e) => e.id === id);
    },
    addEmployee: (employee: Omit<Employee, 'id'>): Employee => {
        const newEmployee = { ...employee, id: uuidv4() };
        employees.push(newEmployee);
        return newEmployee;
    },
    updateEmployee: (id: string, updatedEmployee: Partial<Employee>): Employee | undefined => {
        const index = employees.findIndex((e) => e.id === id);
        if (index !== -1) {
            employees[index] = { ...employees[index], ...updatedEmployee };
            return employees[index];
        }
        return undefined;
    },
    deleteEmployee: (id: string): void => {
        employees = employees.filter((e) => e.id !== id);
    },
};