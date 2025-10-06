/**
 * @license
 * Copyright 2025 Me. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at the root of this project.
 */
import { v4 as uuidv4 } from 'uuid';
import { SalaryStructure, Payslip, Employee } from '../types/types';
import { attendanceService } from './attendanceService';
import { employeeService } from './employeeService';

// Mock data
let salaryStructures: SalaryStructure[] = [];

export const payrollService = {
    setSalaryStructure: (structure: SalaryStructure): SalaryStructure => {
        const index = salaryStructures.findIndex(s => s.employeeId === structure.employeeId);
        if (index !== -1) {
            salaryStructures[index] = structure;
        } else {
            salaryStructures.push(structure);
        }
        return structure;
    },

    getSalaryStructure: (employeeId: string): SalaryStructure | undefined => {
        return salaryStructures.find(s => s.employeeId === employeeId);
    },

    // A simple salary calculation logic
    calculateSalary: (employeeId: string, month: number, year: number): Omit<Payslip, 'id'> => {
        const structure = salaryStructures.find(s => s.employeeId === employeeId);
        if (!structure) {
            throw new Error('Salary structure not defined for this employee.');
        }

        const attendance = attendanceService.getAttendanceForEmployee(employeeId);
        const workingDays = new Date(year, month + 1, 0).getDate();

        // A very basic calculation for LOP (Loss of Pay)
        // This is a simplified example. A real-world scenario would be more complex.
        const workedHours = attendance
            .filter(a => a.clockOut && a.clockIn.getMonth() === month && a.clockIn.getFullYear() === year)
            .reduce((acc, a) => acc + (a.clockOut!.getTime() - a.clockIn.getTime()), 0) / (1000 * 60 * 60);

        // Assuming an 8-hour workday
        const expectedHours = workingDays * 8;
        const salaryMultiplier = Math.min(workedHours / expectedHours, 1);

        const grossSalary = structure.basic + structure.hra + structure.da + structure.allowances;
        const proratedGross = grossSalary * salaryMultiplier;
        const netSalary = proratedGross - structure.deductions;

        return {
            employeeId,
            month,
            year,
            grossSalary: proratedGross,
            netSalary,
            deductions: structure.deductions,
        };
    },

    generatePayslip: (employeeId: string, month: number, year: number): Payslip => {
        const calculatedSalary = payrollService.calculateSalary(employeeId, month, year);
        const payslip: Payslip = {
            id: uuidv4(),
            ...calculatedSalary,
        };
        // In a real app, you would save this to a database
        return payslip;
    },
};