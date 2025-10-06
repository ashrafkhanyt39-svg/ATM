/**
 * @license
 * Copyright 2025 Me. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at the root of this project.
 */
import { v4 as uuidv4 } from 'uuid';
import { LeaveRequest, LeaveStatus } from '../types/types';

let leaveRequests: LeaveRequest[] = [];

export const leaveService = {
    applyForLeave: (request: Omit<LeaveRequest, 'id' | 'status'>): LeaveRequest => {
        const newRequest: LeaveRequest = {
            ...request,
            id: uuidv4(),
            status: 'Pending',
        };
        leaveRequests.push(newRequest);
        return newRequest;
    },

    getLeaveRequestsForEmployee: (employeeId: string): LeaveRequest[] => {
        return leaveRequests.filter(req => req.employeeId === employeeId);
    },

    getAllLeaveRequests: (): LeaveRequest[] => {
        return leaveRequests;
    },

    updateLeaveStatus: (requestId: string, status: LeaveStatus): LeaveRequest | undefined => {
        const requestIndex = leaveRequests.findIndex(req => req.id === requestId);
        if (requestIndex !== -1) {
            leaveRequests[requestIndex].status = status;
            return leaveRequests[requestIndex];
        }
        return undefined;
    },
};