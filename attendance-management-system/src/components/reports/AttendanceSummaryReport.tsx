/**
 * @license
 * Copyright 2025 Me. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at the root of this project.
 */
import React, { useState } from 'react';
import { reportingService } from '../../services/reportingService';

const AttendanceSummaryReport: React.FC = () => {
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [summary, setSummary] = useState<any[]>([]);

    const handleGenerateReport = () => {
        const start = new Date(startDate);
        const end = new Date(endDate);
        const reportData = reportingService.generateAttendanceSummary(start, end);
        setSummary(reportData);
    };

    return (
        <div>
            <h3>Attendance Summary</h3>
            <div>
                <label>Start Date:</label>
                <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
                <label>End Date:</label>
                <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                <button onClick={handleGenerateReport}>Generate Report</button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Employee Name</th>
                        <th>Days Present</th>
                        <th>Total Hours</th>
                    </tr>
                </thead>
                <tbody>
                    {summary.map((row, index) => (
                        <tr key={index}>
                            <td>{row.employeeName}</td>
                            <td>{row.daysPresent}</td>
                            <td>{row.totalHours}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AttendanceSummaryReport;