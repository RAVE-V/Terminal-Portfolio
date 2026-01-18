import React, { useState, useEffect } from 'react';

interface HashProps {
    algorithm: string;
    text: string;
    isDarkMode: boolean;
}

const Hash: React.FC<HashProps> = ({ algorithm, text, isDarkMode }) => {
    const [hash, setHash] = useState<string>('Computing...');
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const computeHash = async () => {
            try {
                const algoMap: Record<string, string> = {
                    'sha256': 'SHA-256',
                    'sha1': 'SHA-1',
                    'sha512': 'SHA-512'
                };

                const webAlgo = algoMap[algorithm.toLowerCase()];
                if (!webAlgo) {
                    if (algorithm.toLowerCase() === 'md5') {
                        setError('MD5 is not supported by Web Crypto API. Try SHA-254 or SHA-512.');
                    } else {
                        setError(`Algorithm ${algorithm} not supported.`);
                    }
                    return;
                }

                const msgUint8 = new TextEncoder().encode(text);
                const hashBuffer = await crypto.subtle.digest(webAlgo, msgUint8);
                const hashArray = Array.from(new Uint8Array(hashBuffer));
                const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
                setHash(hashHex);
            } catch (err) {
                setError('Failed to compute hash.');
            }
        };

        computeHash();
    }, [algorithm, text]);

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
                {algorithm.toUpperCase()} Hash for &quot;{text.length > 20 ? text.substring(0, 20) + '...' : text}&quot;:
            </div>
            <div style={{
                fontFamily: 'monospace',
                wordBreak: 'break-all',
                color: isDarkMode ? '#0f0' : '#16a34a',
                fontSize: '14px'
            }}>
                {hash}
            </div>
        </div>
    );
};

export default Hash;
