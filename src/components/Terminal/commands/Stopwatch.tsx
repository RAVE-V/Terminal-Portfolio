import React, { useState, useEffect } from 'react';

interface StopwatchProps {
    isDarkMode: boolean;
}

const Stopwatch: React.FC<StopwatchProps> = ({ isDarkMode }) => {
    const [time, setTime] = useState(0);
    const [isActive, setIsActive] = useState(true);

    useEffect(() => {
        let interval: any = null;
        if (isActive) {
            interval = setInterval(() => {
                setTime(time => time + 10);
            }, 10);
        } else {
            if (interval) clearInterval(interval);
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [isActive]);

    const formatTime = (ms: number) => {
        const minutes = Math.floor(ms / 60000);
        const seconds = Math.floor((ms % 60000) / 1000);
        const centiseconds = Math.floor((ms % 1000) / 10);
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${centiseconds.toString().padStart(2, '0')}`;
    };

    return (
        <div style={{
            padding: '16px',
            border: isDarkMode ? '1px solid #0f0' : '1px solid #ccc',
            borderRadius: '8px',
            maxWidth: '300px',
            background: isDarkMode ? 'rgba(0, 255, 0, 0.05)' : 'rgba(0, 0, 0, 0.02)',
            marginTop: '8px'
        }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '16px', textAlign: 'center', fontFamily: 'monospace' }}>
                {formatTime(time)}
            </div>

            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                <button
                    onClick={() => setIsActive(!isActive)}
                    style={{
                        padding: '4px 12px',
                        cursor: 'pointer',
                        background: isDarkMode ? 'rgba(0, 255, 0, 0.1)' : '#eee',
                        border: isDarkMode ? '1px solid #0f0' : '1px solid #ccc',
                        color: isDarkMode ? '#0f0' : '#333',
                        borderRadius: '4px'
                    }}
                >
                    {isActive ? 'Pause' : 'Start'}
                </button>
                <button
                    onClick={() => {
                        setIsActive(false);
                        setTime(0);
                    }}
                    style={{
                        padding: '4px 12px',
                        cursor: 'pointer',
                        background: isDarkMode ? 'rgba(0, 255, 0, 0.1)' : '#eee',
                        border: isDarkMode ? '1px solid #0f0' : '1px solid #ccc',
                        color: isDarkMode ? '#0f0' : '#333',
                        borderRadius: '4px'
                    }}
                >
                    Reset
                </button>
            </div>
        </div>
    );
};

export default Stopwatch;
