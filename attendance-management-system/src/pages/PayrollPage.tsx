/**
 * @license
 * Copyright 2025 Me. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at the root of this project.
 */
import React, { useState, useEffect } from 'react';
import { employeeService } from '../services/employeeService';
import { payrollService } from '../services/payrollService';
import { Employee, Payslip } from '../types/types';

const PayrollPage: React.FC = () => {
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [payslips, setPayslips] = useState<Payslip[]>([]);
    const [month, setMonth] = useState(new Date().getMonth());
    const [year, setYear] = useState(new Date().getFullYear());

    useEffect(() => {
        setEmployees(employeeService.getEmployees());
    }, []);

    const handleCalculatePayroll = () => {
        const newPayslips: Payslip[] = [];
        employees.forEach(employee => {
            try {
                const payslip = payrollService.generatePayslip(employee.id, month, year);
                newPayslips.push(payslip);
            } catch (error) {
                console.error(`Could not calculate salary for ${employee.name}:`, error);
            }
        });
        setPayslips(newPayslips);
    };

    return (
        <div>
            <h2>Payroll Processing</h2>
            <div>
                <label>Month:</label>
                <input type="number" value={month + 1} onChange={e => setMonth(parseInt(e.target.value) - 1)} />
                <label>Year:</label>
                <input type="number" value={year} onChange={e => setYear(parseInt(e.target.value))} />
                <button onClick={handleCalculatePayroll}>Calculate Payroll</button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Employee Name</th>
                        <th>Gross Salary</th>
                        <th>Deductions</th>
                        <th>Net Salary</th>
                        <th>Payslip ID</th>
                    </tr>
                </thead>
                <tbody>
                    {payslips.map(payslip => {
                        const employee = employees.find(e => e.id === payslip.employeeId);
                        return (
                            <tr key={payslip.id}>
                                <td>{employee?.name}</td>
                                <td>{payslip.grossSalary.toFixed(2)}</td>
                                <td>{payslip.deductions.toFixed(2)}</td>
                                <td>{payslip.netSalary.toFixed(2)}</td>
                                <td>{payslip.id}</td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};

export default PayrollPage;