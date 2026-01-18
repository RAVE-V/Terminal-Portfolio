import React, { useState, useEffect } from 'react';

interface AsciiGeneratorProps {
    text: string;
    isDarkMode: boolean;
}

const AsciiGenerator: React.FC<AsciiGeneratorProps> = ({ text, isDarkMode }) => {
    const [ascii, setAscii] = useState<string>('Generating...');
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchAscii = async () => {
            try {
                // Using artii API through a proxy if needed, but artii usually works
                // herokuapp can be slow, adding a timeout
                const controller = new AbortController();
                const timeoutId = setTimeout(() => controller.abort(), 5000);

                const response = await fetch(`https://artii.herokuapp.com/make?text=${encodeURIComponent(text)}`, {
                    signal: controller.signal
                });

                clearTimeout(timeoutId);

                if (!response.ok) throw new Error('API failed');

                const data = await response.text();
                setAscii(data);
            } catch (err) {
                // Fallback to a very simple internal generator if API fails
                setAscii(text.split('').join(' '));
                setError('API Error: Showing simplified version.');
            }
        };

        if (text) fetchAscii();
    }, [text]);

    return (
        <div style={{ marginTop: '8px' }}>
            <pre style={{
                fontFamily: 'monospace',
                fontSize: 'clamp(8px, 1.5vw, 12px)',
                lineHeight: 1.1,
                color: isDarkMode ? '#0f0' : 'black',
                overflowX: 'auto',
                whiteSpace: 'pre'
            }}>
                {ascii}
            </pre>
            {error && <div style={{ fontSize: '10px', color: '#999', marginTop: '4px' }}>({error})</div>}
        </div>
    );
};

export default AsciiGenerator;
