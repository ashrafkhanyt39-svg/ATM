/**
 * @license
 * Copyright 2025 Me. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at the root of this project.
 */
import React, { useState, useEffect } from 'react';
import { Employee, Department, Designation, Role } from '../types/types';

interface EmployeeFormProps {
    employee?: Employee;
    onSubmit: (employee: Omit<Employee, 'id'>) => void;
}

const EmployeeForm: React.FC<EmployeeFormProps> = ({ employee, onSubmit }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    // Mock data for dropdowns
    const departments: Department[] = [{ id: 'd1', name: 'Engineering' }, { id: 'd2', name: 'Human Resources' }];
    const designations: Designation[] = [{ id: 'des1', name: 'Software Engineer' }, { id: 'des2', name: 'HR Manager' }];
    const roles: Role[] = [{ id: 'r1', name: 'Admin' }, { id: 'r2', name: 'HR' }, { id: 'r3', name: 'Manager' }, { id: 'r4', name: 'Employee' }];

    const [department, setDepartment] = useState<Department>(departments[0]);
    const [designation, setDesignation] = useState<Designation>(designations[0]);
    const [role, setRole] = useState<Role>(roles[3]);

    useEffect(() => {
        if (employee) {
            setName(employee.name);
            setEmail(employee.email);
            setDepartment(employee.department);
            setDesignation(employee.designation);
            setRole(employee.role);
        }
    }, [employee]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({ name, email, department, designation, role });
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Name:</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div>
                <label>Email:</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div>
                <label>Department:</label>
                <select value={department.id} onChange={(e) => setDepartment(departments.find(d => d.id === e.target.value) || departments[0])}>
                    {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
            </div>
            <div>
                <label>Designation:</label>
                <select value={designation.id} onChange={(e) => setDesignation(designations.find(d => d.id === e.target.value) || designations[0])}>
                    {designations.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
            </div>
            <div>
                <label>Role:</label>
                <select value={role.id} onChange={(e) => setRole(roles.find(r => r.id === e.target.value) || roles[3])}>
                    {roles.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                </select>
            </div>
            <button type="submit">Save</button>
        </form>
    );
};

export default EmployeeForm;