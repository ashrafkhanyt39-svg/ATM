/**
 * @license
 * Copyright 2025 Me. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at the root of this project.
 */
import React, { useState, useEffect } from 'react';
import { policyService } from '../services/policyService';
import { AttendancePolicy } from '../types/types';

const AttendancePolicyPage: React.FC = () => {
    const [policy, setPolicy] = useState<AttendancePolicy | null>(null);

    useEffect(() => {
        setPolicy(policyService.getPolicy());
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (policy) {
            setPolicy({ ...policy, [e.target.name]: parseInt(e.target.value) });
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (policy) {
            policyService.updatePolicy(policy);
            alert('Policy updated successfully!');
        }
    };

    if (!policy) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h2>Attendance Policy</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Grace Period (minutes):</label>
                    <input
                        type="number"
                        name="gracePeriodMinutes"
                        value={policy.gracePeriodMinutes}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label>Auto-mark Absent After (minutes):</label>
                    <input
                        type="number"
                        name="autoMarkAbsentAfterMinutes"
                        value={policy.autoMarkAbsentAfterMinutes}
                        onChange={handleChange}
                    />
                </div>
                <button type="submit">Save Policy</button>
            </form>
        </div>
    );
};

export default AttendancePolicyPage;