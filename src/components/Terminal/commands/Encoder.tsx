import React, { useState, useEffect } from 'react';

interface EncoderProps {
    type: string;
    text: string;
    isDarkMode: boolean;
}

const Encoder: React.FC<EncoderProps> = ({ type, text, isDarkMode }) => {
    const [result, setResult] = useState<string>('');
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        try {
            let encoded = '';
            const lowerType = type.toLowerCase();

            switch (lowerType) {
                case 'url':
                    encoded = encodeURIComponent(text);
                    break;

                case 'html':
                    encoded = text
                        .replace(/&/g, '&amp;')
                        .replace(/</g, '&lt;')
                        .replace(/>/g, '&gt;')
                        .replace(/"/g, '&quot;')
                        .replace(/'/g, '&#39;');
                    break;

                case 'hex':
                    encoded = Array.from(text)
                        .map(char => char.charCodeAt(0).toString(16).padStart(2, '0'))
                        .join(' ');
                    break;

                case 'binary':
                    encoded = Array.from(text)
                        .map(char => char.charCodeAt(0).toString(2).padStart(8, '0'))
                        .join(' ');
                    break;

                case 'rot13':
                    encoded = text.replace(/[a-zA-Z]/g, char => {
                        const start = char <= 'Z' ? 65 : 97;
                        return String.fromCharCode(((char.charCodeAt(0) - start + 13) % 26) + start);
                    });
                    break;

                case 'unicode':
                    encoded = Array.from(text)
                        .map(char => '\\u' + char.charCodeAt(0).toString(16).padStart(4, '0'))
                        .join('');
                    break;

                case 'morse':
                    const morseMap: Record<string, string> = {
                        'a': '.-', 'b': '-...', 'c': '-.-.', 'd': '-..', 'e': '.',
                        'f': '..-.', 'g': '--.', 'h': '....', 'i': '..', 'j': '.---',
                        'k': '-.-', 'l': '.-..', 'm': '--', 'n': '-.', 'o': '---',
                        'p': '.--.', 'q': '--.-', 'r': '.-.', 's': '...', 't': '-',
                        'u': '..-', 'v': '...-', 'w': '.--', 'x': '-..-', 'y': '-.--',
                        'z': '--..', '0': '-----', '1': '.----', '2': '..---', '3': '...--',
                        '4': '....-', '5': '.....', '6': '-....', '7': '--...', '8': '---..',
                        '9': '----.', ' ': '/'
                    };
                    encoded = text.toLowerCase().split('').map(char => morseMap[char] || char).join(' ');
                    break;

                default:
                    setError(`Encoding type '${type}' not supported. Try: url, html, hex, binary, rot13, unicode, morse`);
                    return;
            }

            setResult(encoded);
        } catch (err) {
            setError('Failed to encode text.');
        }
    }, [type, text]);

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
                {type.toUpperCase()} Encoded:
            </div>
            <div style={{
                fontFamily: 'monospace',
                wordBreak: 'break-all',
                color: isDarkMode ? '#0f0' : '#2563eb',
                fontSize: '14px',
                maxHeight: '200px',
                overflowY: 'auto'
            }}>
                {result}
            </div>
        </div>
    );
};

export default Encoder;
