/**
 * @license
 * Copyright 2025 Me. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at the root of this project.
 */
import { v4 as uuidv4 } from 'uuid';
import { Attendance } from '../types/types';

let attendanceRecords: Attendance[] = [];

export const attendanceService = {
    clockIn: (employeeId: string): Attendance => {
        const now = new Date();
        // Check if there's already an open attendance record for the employee
        const existingRecord = attendanceRecords.find(
            (r) => r.employeeId === employeeId && !r.clockOut
        );

        if (existingRecord) {
            // Can't clock in if already clocked in
            throw new Error('You have already clocked in.');
        }

        const newRecord: Attendance = {
            id: uuidv4(),
            employeeId,
            clockIn: now,
        };
        attendanceRecords.push(newRecord);
        return newRecord;
    },

    clockOut: (employeeId: string): Attendance => {
        const now = new Date();
        const recordIndex = attendanceRecords.findIndex(
            (r) => r.employeeId === employeeId && !r.clockOut
        );

        if (recordIndex === -1) {
            throw new Error('You have not clocked in yet.');
        }

        attendanceRecords[recordIndex].clockOut = now;
        return attendanceRecords[recordIndex];
    },

    getAttendanceForEmployee: (employeeId: string): Attendance[] => {
        return attendanceRecords.filter((r) => r.employeeId === employeeId);
    },

    getCurrentStatus: (employeeId: string): 'Clocked In' | 'Clocked Out' => {
        const openRecord = attendanceRecords.find(
            (r) => r.employeeId === employeeId && !r.clockOut
        );
        return openRecord ? 'Clocked In' : 'Clocked Out';
    },
};