/**
 * @license
 * Copyright 2025 Me. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at the root of this project.
 */export interface Employee {
    id: string;
    name: string;
    email: string;
    department: Department;
    designation: Designation;
    role: Role;
}

export interface Department {
    id: string;
    name: string;
}

export interface Designation {
    id: string;
    name: string;
}

export interface Role {
    id: string;
    name: 'Admin' | 'HR' | 'Manager' | 'Employee';
}

export interface Attendance {
    id: string;
    employeeId: string;
    clockIn: Date;
    clockOut?: Date;
}

export interface SalaryStructure {
    employeeId: string;
    basic: number;
    hra: number;
    da: number;
    allowances: number;
    deductions: number;
}

export interface Payslip {
    id: string;
    employeeId: string;
    month: number;
    year: number;
    grossSalary: number;
    netSalary: number;
    deductions: number;
}

export type LeaveStatus = 'Pending' | 'Approved' | 'Rejected';

export interface LeaveRequest {
    id: string;
    employeeId: string;
    startDate: Date;
    endDate: Date;
    leaveType: string; // e.g., 'Sick Leave', 'Vacation'
    status: LeaveStatus;
    reason: string;
}

export interface Shift {
    id: string;
    name: string;
    startTime: string; // e.g., "09:00"
    endTime: string;   // e.g., "17:00"
}

export interface ShiftAssignment {
    employeeId: string;
    shiftId: string;
}

export interface AttendancePolicy {
    gracePeriodMinutes: number;
    autoMarkAbsentAfterMinutes: number;
}