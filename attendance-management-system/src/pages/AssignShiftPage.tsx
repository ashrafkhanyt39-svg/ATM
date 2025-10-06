/**
 * @license
 * Copyright 2025 Me. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at the root of this project.
 */
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { shiftService } from '../services/shiftService';
import { employeeService } from '../services/employeeService';
import { Shift, Employee } from '../types/types';

const AssignShiftPage: React.FC = () => {
    const { employeeId } = useParams<{ employeeId: string }>();
    const navigate = useNavigate();
    const [shifts, setShifts] = useState<Shift[]>([]);
    const [selectedShift, setSelectedShift] = useState<string>('');
    const employee = employeeId ? employeeService.getEmployeeById(employeeId) : undefined;

    useEffect(() => {
        setShifts(shiftService.getShifts());
        const currentShift = employeeId ? shiftService.getShiftForEmployee(employeeId) : undefined;
        if (currentShift) {
            setSelectedShift(currentShift.id);
        } else if (shifts.length > 0) {
            setSelectedShift(shifts[0].id);
        }
    }, [employeeId, shifts]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (employeeId && selectedShift) {
            shiftService.assignShift(employeeId, selectedShift);
            navigate('/employees');
        }
    };

    if (!employee) {
        return <div>Employee not found</div>;
    }

    return (
        <div>
            <h2>Assign Shift for {employee.name}</h2>
            <form onSubmit={handleSubmit}>
                <select value={selectedShift} onChange={(e) => setSelectedShift(e.target.value)}>
                    {shifts.map(shift => (
                        <option key={shift.id} value={shift.id}>{shift.name}</option>
                    ))}
                </select>
                <button type="submit">Assign Shift</button>
            </form>
        </div>
    );
};

export default AssignShiftPage;