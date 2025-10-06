/**
 * @license
 * Copyright 2025 Me. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at the root of this project.
 */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm';
import { employeeService } from '../services/employeeService';
import { Employee } from '../types/types';

const AddEmployeePage: React.FC = () => {
    const navigate = useNavigate();

    const handleSubmit = (employee: Omit<Employee, 'id'>) => {
        employeeService.addEmployee(employee);
        navigate('/employees');
    };

    return (
        <div>
            <h2>Add Employee</h2>
            <EmployeeForm onSubmit={handleSubmit} />
        </div>
    );
};

export default AddEmployeePage;