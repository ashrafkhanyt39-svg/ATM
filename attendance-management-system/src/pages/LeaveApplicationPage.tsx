/**
 * @license
 * Copyright 2025 Me. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at the root of this project.
 */
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { leaveService } from '../services/leaveService';

const LeaveApplicationPage: React.FC = () => {
    const { userId } = useParams<{ userId: string }>();
    const navigate = useNavigate();
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [leaveType, setLeaveType] = useState('Vacation');
    const [reason, setReason] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (userId) {
            leaveService.applyForLeave({
                employeeId: userId,
                startDate: new Date(startDate),
                endDate: new Date(endDate),
                leaveType,
                reason,
            });
            // In a real app, you might want to show a confirmation message
            navigate(`/dashboard/${userId}`); // Redirect back to dashboard
        }
    };

    return (
        <div>
            <h2>Apply for Leave</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Leave Type:</label>
                    <select value={leaveType} onChange={(e) => setLeaveType(e.target.value)}>
                        <option value="Vacation">Vacation</option>
                        <option value="Sick Leave">Sick Leave</option>
                        <option value="Personal Leave">Personal Leave</option>
                    </select>
                </div>
                <div>
                    <label>Start Date:</label>
                    <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} required />
                </div>
                <div>
                    <label>End Date:</label>
                    <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} required />
                </div>
                <div>
                    <label>Reason:</label>
                    <textarea value={reason} onChange={(e) => setReason(e.target.value)} required />
                </div>
                <button type="submit">Submit Request</button>
            </form>
        </div>
    );
};

export default LeaveApplicationPage;