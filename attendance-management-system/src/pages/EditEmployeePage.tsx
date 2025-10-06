/**
 * @license
 * Copyright 2025 Me. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at the root of this project.
 */
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm';
import { employeeService } from '../services/employeeService';
import { Employee } from '../types/types';

const EditEmployeePage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const employee = id ? employeeService.getEmployeeById(id) : undefined;

    const handleSubmit = (updatedEmployee: Omit<Employee, 'id'>) => {
        if (id) {
            employeeService.updateEmployee(id, updatedEmployee);
            navigate('/employees');
        }
    };

    if (!employee) {
        return <div>Employee not found</div>;
    }

    return (
        <div>
            <h2>Edit Employee</h2>
            <EmployeeForm employee={employee} onSubmit={handleSubmit} />
        </div>
    );
};

export default EditEmployeePage;