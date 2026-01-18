import React, { useState, useEffect } from 'react';

interface DiceProps {
    isDarkMode: boolean;
}

const Dice: React.FC<DiceProps> = ({ isDarkMode }) => {
    const [result, setResult] = useState<number | null>(null);
    const [rolling, setRolling] = useState(true);

    useEffect(() => {
        // Animation effect
        const timer = setTimeout(() => {
            setRolling(false);
            setResult(Math.floor(Math.random() * 6) + 1);
        }, 600);
        return () => clearTimeout(timer);
    }, []);

    const getDieFace = (num: number) => {
        switch (num) {
            case 1: return ['     ', '  ●  ', '     '];
            case 2: return ['●    ', '     ', '    ●'];
            case 3: return ['●    ', '  ●  ', '    ●'];
            case 4: return ['●   ●', '     ', '●   ●'];
            case 5: return ['●   ●', '  ●  ', '●   ●'];
            case 6: return ['●   ●', '●   ●', '●   ●'];
            default: return ['     ', '  ?  ', '     '];
        }
    };

    if (rolling) {
        return (
            <div style={{ color: isDarkMode ? '#0f0' : 'black', fontStyle: 'italic' }}>
                Rolling the dice... 🎲
            </div>
        );
    }

    return (
        <div style={{ marginTop: '8px' }}>
            <div style={{
                border: isDarkMode ? '2px solid #0f0' : '2px solid #000',
                borderRadius: '8px',
                width: '60px',
                height: '60px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '4px'
            }}>
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    fontSize: '12px',
                    lineHeight: '14px',
                    fontWeight: 'bold',
                    color: isDarkMode ? '#0f0' : '#000'
                }}>
                    {result && getDieFace(result).map((line, i) => (
                        <pre key={i} style={{ margin: 0 }}>{line}</pre>
                    ))}
                </div>
            </div>
            <div style={{ marginTop: '8px', color: isDarkMode ? '#ccc' : '#555' }}>
                You rolled a <span style={{ fontWeight: 'bold', color: isDarkMode ? '#0f0' : 'black' }}>{result}</span>!
            </div>
        </div>
    );
};

export default Dice;
