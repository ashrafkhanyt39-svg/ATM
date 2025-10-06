/**
 * @license
 * Copyright 2025 Me. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at the root of this project.
 */
import React, { useState, useEffect } from 'react';
import { shiftService } from '../services/shiftService';
import { Shift } from '../types/types';

const ShiftManagementPage: React.FC = () => {
    const [shifts, setShifts] = useState<Shift[]>([]);
    const [newShiftName, setNewShiftName] = useState('');
    const [newShiftStartTime, setNewShiftStartTime] = useState('');
    const [newShiftEndTime, setNewShiftEndTime] = useState('');

    useEffect(() => {
        setShifts(shiftService.getShifts());
    }, []);

    const handleCreateShift = (e: React.FormEvent) => {
        e.preventDefault();
        const newShift = {
            name: newShiftName,
            startTime: newShiftStartTime,
            endTime: newShiftEndTime,
        };
        shiftService.createShift(newShift);
        setShifts(shiftService.getShifts());
        // Reset form
        setNewShiftName('');
        setNewShiftStartTime('');
        setNewShiftEndTime('');
    };

    return (
        <div>
            <h2>Shift Management</h2>
            <div>
                <h3>Create New Shift</h3>
                <form onSubmit={handleCreateShift}>
                    <input
                        type="text"
                        placeholder="Shift Name"
                        value={newShiftName}
                        onChange={(e) => setNewShiftName(e.target.value)}
                        required
                    />
                    <input
                        type="time"
                        value={newShiftStartTime}
                        onChange={(e) => setNewShiftStartTime(e.target.value)}
                        required
                    />
                    <input
                        type="time"
                        value={newShiftEndTime}
                        onChange={(e) => setNewShiftEndTime(e.target.value)}
                        required
                    />
                    <button type="submit">Create Shift</button>
                </form>
            </div>
            <div>
                <h3>Existing Shifts</h3>
                <ul>
                    {shifts.map((shift) => (
                        <li key={shift.id}>
                            {shift.name} ({shift.startTime} - {shift.endTime})
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default ShiftManagementPage;