/**
 * @license
 * Copyright 2025 Me. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at the root of this project.
 */
import React, { useState, useEffect } from 'react';
import { leaveService } from '../services/leaveService';
import { LeaveRequest, LeaveStatus } from '../types/types';
import { employeeService } from '../services/employeeService';

const LeaveManagementPage: React.FC = () => {
    const [requests, setRequests] = useState<LeaveRequest[]>([]);

    useEffect(() => {
        setRequests(leaveService.getAllLeaveRequests());
    }, []);

    const handleUpdateStatus = (requestId: string, status: LeaveStatus) => {
        leaveService.updateLeaveStatus(requestId, status);
        setRequests(leaveService.getAllLeaveRequests());
    };

    const getEmployeeName = (employeeId: string) => {
        const employee = employeeService.getEmployeeById(employeeId);
        return employee ? employee.name : 'Unknown Employee';
    };

    return (
        <div>
            <h2>Leave Management</h2>
            <table>
                <thead>
                    <tr>
                        <th>Employee</th>
                        <th>Start Date</th>
                        <th>End Date</th>
                        <th>Leave Type</th>
                        <th>Reason</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {requests.map((request) => (
                        <tr key={request.id}>
                            <td>{getEmployeeName(request.employeeId)}</td>
                            <td>{request.startDate.toDateString()}</td>
                            <td>{request.endDate.toDateString()}</td>
                            <td>{request.leaveType}</td>
                            <td>{request.reason}</td>
                            <td>{request.status}</td>
                            <td>
                                {request.status === 'Pending' && (
                                    <>
                                        <button onClick={() => handleUpdateStatus(request.id, 'Approved')}>Approve</button>
                                        <button onClick={() => handleUpdateStatus(request.id, 'Rejected')}>Reject</button>
                                    </>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default LeaveManagementPage;