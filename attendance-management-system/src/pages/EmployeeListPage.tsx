/**
 * @license
 * Copyright 2025 Me. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at the root of this project.
 */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { employeeService } from '../services/employeeService';
import { Employee } from '../types/types';

const EmployeeListPage: React.FC = () => {
    const [employees, setEmployees] = useState<Employee[]>([]);

    useEffect(() => {
        setEmployees(employeeService.getEmployees());
    }, []);

    const handleDelete = (id: string) => {
        employeeService.deleteEmployee(id);
        setEmployees(employeeService.getEmployees());
    };

    return (
        <div>
            <h2>Employee Management</h2>
            <Link to="/employees/new">Add Employee</Link>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Designation</th>
                        <th>Role</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map((employee) => (
                        <tr key={employee.id}>
                            <td>{employee.name}</td>
                            <td>{employee.email}</td>
                            <td>{employee.department.name}</td>
                            <td>{employee.designation.name}</td>
                            <td>{employee.role.name}</td>
                            <td>
                                <Link to={`/employees/edit/${employee.id}`}>Edit</Link>
                                <button onClick={() => handleDelete(employee.id)}>Delete</button>
                                <Link to={`/salary-structure/${employee.id}`}>Salary</Link>
                                <Link to={`/assign-shift/${employee.id}`}>Assign Shift</Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default EmployeeListPage;