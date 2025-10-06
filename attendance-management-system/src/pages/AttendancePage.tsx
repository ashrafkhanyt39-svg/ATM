/**
 * @license
 * Copyright 2025 Me. All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at the root of this project.
 */
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { attendanceService } from '../services/attendanceService';

const AttendancePage: React.FC = () => {
    const { userId } = useParams<{ userId: string }>();
    const [status, setStatus] = useState<'Clocked In' | 'Clocked Out'>('Clocked Out');
    const [error, setError] = useState<string | null>(null);
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        if (userId) {
            setStatus(attendanceService.getCurrentStatus(userId));
        }
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, [userId]);

    const handleClockIn = () => {
        try {
            if (userId) {
                attendanceService.clockIn(userId);
                setStatus('Clocked In');
                setError(null);
            }
        } catch (err: any) {
            setError(err.message);
        }
    };

    const handleClockOut = () => {
        try {
            if (userId) {
                attendanceService.clockOut(userId);
                setStatus('Clocked Out');
                setError(null);
            }
        } catch (err: any) {
            setError(err.message);
        }
    };

    return (
        <div>
            <h2>Attendance</h2>
            <p>Current Time: {currentTime.toLocaleTimeString()}</p>
            <p>Your Status: {status}</p>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <div>
                {status === 'Clocked Out' ? (
                    <button onClick={handleClockIn}>Clock In</button>
                ) : (
                    <button onClick={handleClockOut}>Clock Out</button>
                )}
            </div>
        </div>
    );
};

export default AttendancePage;