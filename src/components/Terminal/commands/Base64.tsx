import React, { useState, useEffect } from 'react';

interface Base64Props {
    mode: 'encode' | 'decode';
    text: string;
    isDarkMode: boolean;
}

const Base64: React.FC<Base64Props> = ({ mode, text, isDarkMode }) => {
    const [result, setResult] = useState<string>('');
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        try {
            if (mode === 'encode') {
                setResult(btoa(text));
            } else {
                setResult(atob(text));
            }
        } catch (err) {
            setError(mode === 'decode' ? 'Invalid Base64 string for decoding.' : 'Failed to encode to Base64.');
        }
    }, [mode, text]);

    if (error) return <div style={{ color: '#ef4444' }}>{error}</div>;

    return (
        <div style={{
            marginTop: '8px',
            padding: '12px',
            border: isDarkMode ? '1px solid #0f0' : '1px solid #ccc',
            borderRadius: '4px',
            backgroundColor: isDarkMode ? 'rgba(0, 255, 0, 0.05)' : 'rgba(0, 0, 0, 0.02)'
        }}>
            <div style={{ fontSize: '12px', color: isDarkMode ? '#999' : '#666', marginBottom: '4px' }}>
                Base64 {mode === 'encode' ? 'Encoded' : 'Decoded'}:
            </div>
            <div style={{
                fontFamily: 'monospace',
                wordBreak: 'break-all',
                color: isDarkMode ? '#0f0' : '#2563eb',
                fontSize: '14px'
            }}>
                {result}
            </div>
        </div>
    );
};

export default Base64;
