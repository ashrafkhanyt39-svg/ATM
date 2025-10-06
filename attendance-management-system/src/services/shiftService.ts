/**
 * @license
 * Copyright 2025 Me. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at the root of this project.
 */
import { v4 as uuidv4 } from 'uuid';
import { Shift, ShiftAssignment } from '../types/types';

let shifts: Shift[] = [
    { id: 's1', name: 'Day Shift', startTime: '09:00', endTime: '17:00' },
    { id: 's2', name: 'Night Shift', startTime: '17:00', endTime: '01:00' },
];
let shiftAssignments: ShiftAssignment[] = [];

export const shiftService = {
    createShift: (shift: Omit<Shift, 'id'>): Shift => {
        const newShift = { ...shift, id: uuidv4() };
        shifts.push(newShift);
        return newShift;
    },

    getShifts: (): Shift[] => {
        return shifts;
    },

    assignShift: (employeeId: string, shiftId: string): ShiftAssignment => {
        const assignment: ShiftAssignment = { employeeId, shiftId };
        // Remove previous assignment for the employee if it exists
        shiftAssignments = shiftAssignments.filter(a => a.employeeId !== employeeId);
        shiftAssignments.push(assignment);
        return assignment;
    },

    getShiftForEmployee: (employeeId: string): Shift | undefined => {
        const assignment = shiftAssignments.find(a => a.employeeId === employeeId);
        if (assignment) {
            return shifts.find(s => s.id === assignment.shiftId);
        }
        return undefined;
    },
};