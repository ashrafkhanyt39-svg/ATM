/**
 * @license
 * Copyright 2025 Me. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at the root of this project.
 */
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { payrollService } from '../services/payrollService';
import { SalaryStructure } from '../types/types';
import { employeeService } from '../services/employeeService';

const SalaryStructurePage: React.FC = () => {
    const { employeeId } = useParams<{ employeeId: string }>();
    const navigate = useNavigate();
    const [structure, setStructure] = useState<SalaryStructure | undefined>(undefined);
    const employee = employeeId ? employeeService.getEmployeeById(employeeId) : undefined;

    useEffect(() => {
        if (employeeId) {
            const existingStructure = payrollService.getSalaryStructure(employeeId);
            if (existingStructure) {
                setStructure(existingStructure);
            } else {
                // Initialize with default values if no structure exists
                setStructure({ employeeId, basic: 0, hra: 0, da: 0, allowances: 0, deductions: 0 });
            }
        }
    }, [employeeId]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (structure) {
            setStructure({ ...structure, [e.target.name]: parseFloat(e.target.value) });
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (structure) {
            payrollService.setSalaryStructure(structure);
            navigate('/employees'); // Redirect back to employee list after saving
        }
    };

    if (!employee) {
        return <div>Employee not found</div>;
    }

    if (!structure) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h2>Salary Structure for {employee.name}</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Basic Salary:</label>
                    <input type="number" name="basic" value={structure.basic} onChange={handleChange} />
                </div>
                <div>
                    <label>HRA:</label>
                    <input type="number" name="hra" value={structure.hra} onChange={handleChange} />
                </div>
                <div>
                    <label>DA:</label>
                    <input type="number" name="da" value={structure.da} onChange={handleChange} />
                </div>
                <div>
                    <label>Allowances:</label>
                    <input type="number" name="allowances" value={structure.allowances} onChange={handleChange} />
                </div>
                <div>
                    <label>Deductions:</label>
                    <input type="number" name="deductions" value={structure.deductions} onChange={handleChange} />
                </div>
                <button type="submit">Save Structure</button>
            </form>
        </div>
    );
};

export default SalaryStructurePage;