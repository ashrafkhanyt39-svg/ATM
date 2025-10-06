/**
 * @license
 * Copyright 2025 Me. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at the root of this project.
 */
import React, { useState } from 'react';
import { reportingService } from '../../services/reportingService';

const SalaryRegisterReport: React.FC = () => {
    const [month, setMonth] = useState(new Date().getMonth());
    const [year, setYear] = useState(new Date().getFullYear());
    const [register, setRegister] = useState<any[]>([]);

    const handleGenerateReport = () => {
        const reportData = reportingService.generateSalaryRegister(month, year);
        setRegister(reportData);
    };

    return (
        <div>
            <h3>Salary Register</h3>
            <div>
                <label>Month:</label>
                <input type="number" value={month + 1} onChange={e => setMonth(parseInt(e.target.value) - 1)} />
                <label>Year:</label>
                <input type="number" value={year} onChange={e => setYear(parseInt(e.target.value))} />
                <button onClick={handleGenerateReport}>Generate Report</button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Employee Name</th>
                        <th>Gross Salary</th>
                        <th>Deductions</th>
                        <th>Net Salary</th>
                    </tr>
                </thead>
                <tbody>
                    {register.map((row, index) => (
                        <tr key={index}>
                            <td>{row.employeeName}</td>
                            {row.error ? (
                                <td colSpan={3}>{row.error}</td>
                            ) : (
                                <>
                                    <td>{row.grossSalary.toFixed(2)}</td>
                                    <td>{row.deductions.toFixed(2)}</td>
                                    <td>{row.netSalary.toFixed(2)}</td>
                                </>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default SalaryRegisterReport;