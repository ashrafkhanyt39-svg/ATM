/**
 * @license
 * Copyright 2025 Me. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at the root of this project.
 */
import React, { useState } from 'react';
import AttendanceSummaryReport from '../components/reports/AttendanceSummaryReport';
import SalaryRegisterReport from '../components/reports/SalaryRegisterReport';

type ReportType = 'none' | 'attendance-summary' | 'salary-register';

const ReportsPage: React.FC = () => {
    const [selectedReport, setSelectedReport] = useState<ReportType>('none');

    const renderReport = () => {
        switch (selectedReport) {
            case 'attendance-summary':
                return <AttendanceSummaryReport />;
            case 'salary-register':
                return <SalaryRegisterReport />;
            default:
                return <p>Please select a report to view.</p>;
        }
    };

    return (
        <div>
            <h2>Reports & Analytics</h2>
            <select onChange={(e) => setSelectedReport(e.target.value as ReportType)} value={selectedReport}>
                <option value="none" disabled>Select a Report</option>
                <option value="attendance-summary">Attendance Summary</option>
                <option value="salary-register">Salary Register</option>
            </select>
            <hr />
            {renderReport()}
        </div>
    );
};

export default ReportsPage;