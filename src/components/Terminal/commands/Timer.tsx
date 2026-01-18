import React, { useState, useEffect } from 'react';

interface TimerProps {
    initialSeconds: number;
    isDarkMode: boolean;
}

const Timer: React.FC<TimerProps> = ({ initialSeconds, isDarkMode }) => {
    const [seconds, setSeconds] = useState(initialSeconds);
    const [isActive, setIsActive] = useState(true);

    const playBeep = () => {
        const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioContext) return;

        const ctx = new AudioContext();
        const oscillators = [
            { freq: 440, startTime: 0, duration: 0.1 },
            { freq: 880, startTime: 0.1, duration: 0.1 },
            { freq: 440, startTime: 0.2, duration: 0.2 }
        ];

        oscillators.forEach(({ freq, startTime, duration }) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.frequency.value = freq;
            osc.start(ctx.currentTime + startTime);
            osc.stop(ctx.currentTime + startTime + duration);
        });
    };

    useEffect(() => {
        let interval: any = null;
        if (isActive && seconds > 0) {
            interval = setInterval(() => {
                setSeconds(seconds => seconds - 1);
            }, 1000);
        } else if (seconds === 0 && isActive) { // Check isActive to start beep only once when hitting 0
            setIsActive(false);
            if (interval) clearInterval(interval);
            playBeep();
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [isActive, seconds]);

    const formatTime = (time: number) => {
        const minutes = Math.floor(time / 60);
        const secs = time % 60;
        return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const progress = (seconds / initialSeconds) * 100;

    return (
        <div style={{
            padding: '16px',
            border: isDarkMode ? '1px solid #0f0' : '1px solid #ccc',
            borderRadius: '8px',
            maxWidth: '300px',
            background: isDarkMode ? 'rgba(0, 255, 0, 0.05)' : 'rgba(0, 0, 0, 0.02)',
            marginTop: '8px'
        }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '8px', textAlign: 'center' }}>
                {formatTime(seconds)}
            </div>

            {/* Visual Progress Bar */}
            <div style={{
                width: '100%',
                height: '8px',
                background: isDarkMode ? 'rgba(0, 255, 0, 0.2)' : '#eee',
                borderRadius: '4px',
                marginBottom: '16px',
                overflow: 'hidden'
            }}>
                <div style={{
                    width: `${progress}%`,
                    height: '100%',
                    background: isDarkMode ? '#0f0' : '#333',
                    transition: 'width 1s linear'
                }} />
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
                    {isActive ? 'Pause' : 'Resume'}
                </button>
                <button
                    onClick={() => {
                        setIsActive(false);
                        setSeconds(initialSeconds);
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

export default Timer;
