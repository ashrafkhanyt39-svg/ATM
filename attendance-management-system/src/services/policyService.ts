/**
 * @license
 * Copyright 2025 Me. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at the root of this project.
 */
import { AttendancePolicy } from '../types/types';

// Default policy
let attendancePolicy: AttendancePolicy = {
    gracePeriodMinutes: 15,
    autoMarkAbsentAfterMinutes: 120,
};

export const policyService = {
    getPolicy: (): AttendancePolicy => {
        return attendancePolicy;
    },

    updatePolicy: (newPolicy: AttendancePolicy): AttendancePolicy => {
        attendancePolicy = newPolicy;
        return attendancePolicy;
    },
};