import React, { useState, useEffect } from 'react';

interface DecoderProps {
    type: string;
    text: string;
    isDarkMode: boolean;
}

const Decoder: React.FC<DecoderProps> = ({ type, text, isDarkMode }) => {
    const [result, setResult] = useState<string>('');
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        try {
            let decoded = '';
            const lowerType = type.toLowerCase();

            switch (lowerType) {
                case 'url':
                    decoded = decodeURIComponent(text);
                    break;

                case 'html':
                    // Use a safe approach: create element and use textContent
                    // This prevents XSS by not executing scripts
                    const parser = new DOMParser();
                    const doc = parser.parseFromString(text, 'text/html');
                    decoded = doc.body.textContent || '';
                    break;

                case 'hex':
                    // Remove spaces and convert hex pairs to characters
                    const hexString = text.replace(/\s/g, '');
                    if (!/^[0-9a-fA-F]*$/.test(hexString)) {
                        throw new Error('Invalid hex string');
                    }
                    const hexPairs = hexString.match(/.{1,2}/g) || [];
                    decoded = hexPairs.map(hex => String.fromCharCode(parseInt(hex, 16))).join('');
                    break;

                case 'binary':
                    // Remove spaces and convert binary strings to characters
                    const binaryString = text.replace(/\s/g, '');
                    if (!/^[01]*$/.test(binaryString)) {
                        throw new Error('Invalid binary string');
                    }
                    const binaryPairs = binaryString.match(/.{1,8}/g) || [];
                    decoded = binaryPairs.map(bin => String.fromCharCode(parseInt(bin, 2))).join('');
                    break;

                case 'rot13':
                    // ROT13 is symmetric, so decoding is the same as encoding
                    decoded = text.replace(/[a-zA-Z]/g, char => {
                        const start = char <= 'Z' ? 65 : 97;
                        return String.fromCharCode(((char.charCodeAt(0) - start + 13) % 26) + start);
                    });
                    break;

                case 'unicode':
                    // Decode unicode escape sequences like \u0048
                    decoded = text.replace(/\\u([0-9a-fA-F]{4})/g, (_match, hex) => {
                        return String.fromCharCode(parseInt(hex, 16));
                    });
                    break;

                case 'morse':
                    const morseToChar: Record<string, string> = {
                        '.-': 'a', '-...': 'b', '-.-.': 'c', '-..': 'd', '.': 'e',
                        '..-.': 'f', '--.': 'g', '....': 'h', '..': 'i', '.---': 'j',
                        '-.-': 'k', '.-..': 'l', '--': 'm', '-.': 'n', '---': 'o',
                        '.--.': 'p', '--.-': 'q', '.-.': 'r', '...': 's', '-': 't',
                        '..-': 'u', '...-': 'v', '.--': 'w', '-..-': 'x', '-.--': 'y',
                        '--..': 'z', '-----': '0', '.----': '1', '..---': '2', '...--': '3',
                        '....-': '4', '.....': '5', '-....': '6', '--...': '7', '---..': '8',
                        '----.': '9', '/': ' '
                    };
                    decoded = text.split(' ').map(code => morseToChar[code] || code).join('');
                    break;

                default:
                    setError(`Decoding type '${type}' not supported. Try: url, html, hex, binary, rot13, unicode, morse`);
                    return;
            }

            setResult(decoded);
        } catch (err) {
            setError(`Failed to decode ${type}. Invalid format.`);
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
                {type.toUpperCase()} Decoded:
            </div>
            <div style={{
                fontFamily: 'monospace',
                wordBreak: 'break-all',
                color: isDarkMode ? '#0f0' : '#16a34a',
                fontSize: '14px',
                maxHeight: '200px',
                overflowY: 'auto'
            }}>
                {result}
            </div>
        </div>
    );
};

export default Decoder;
