/**
 * @license
 * Copyright 2025 Me. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at the root of this project.
 */
import { attendanceService } from './attendanceService';
import { payrollService } from './payrollService';
import { employeeService } from './employeeService';
import { Employee, Attendance, Payslip } from '../types/types';

export const reportingService = {
    generateAttendanceSummary: (startDate: Date, endDate: Date): any[] => {
        const employees = employeeService.getEmployees();
        const summary = employees.map(employee => {
            const attendance = attendanceService.getAttendanceForEmployee(employee.id)
                .filter(a => a.clockIn >= startDate && a.clockIn <= endDate);

            const totalHours = attendance.reduce((acc, a) => {
                if (a.clockOut) {
                    return acc + (a.clockOut.getTime() - a.clockIn.getTime());
                }
                return acc;
            }, 0) / (1000 * 60 * 60);

            return {
                employeeName: employee.name,
                daysPresent: attendance.length,
                totalHours: totalHours.toFixed(2),
            };
        });
        return summary;
    },

    generateSalaryRegister: (month: number, year: number): any[] => {
        const employees = employeeService.getEmployees();
        const register = employees.map(employee => {
            try {
                const payslip = payrollService.calculateSalary(employee.id, month, year);
                return {
                    employeeName: employee.name,
                    ...payslip,
                };
            } catch (error) {
                return {
                    employeeName: employee.name,
                    error: 'Salary not calculated',
                };
            }
        });
        return register;
    },
};