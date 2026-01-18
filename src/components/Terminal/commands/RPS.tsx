import React, { useState } from 'react';

interface RPSProps {
    isDarkMode: boolean;
}

const RPS: React.FC<RPSProps> = ({ isDarkMode }) => {
    const [userChoice, setUserChoice] = useState<string | null>(null);
    const [compChoice, setCompChoice] = useState<string | null>(null);
    const [result, setResult] = useState<string | null>(null);

    const choices = ['rock', 'paper', 'scissors'];
    const emojis: { [key: string]: string } = { rock: '🪨', paper: '📄', scissors: '✂️' };

    const playGame = (choice: string) => {
        const comp = choices[Math.floor(Math.random() * choices.length)];
        setUserChoice(choice);
        setCompChoice(comp);

        if (choice === comp) {
            setResult('Draw!');
        } else if (
            (choice === 'rock' && comp === 'scissors') ||
            (choice === 'paper' && comp === 'rock') ||
            (choice === 'scissors' && comp === 'paper')
        ) {
            setResult('You Win! 🎉');
        } else {
            setResult('You Lose! 🤖');
        }
    };

    const resetGame = () => {
        setUserChoice(null);
        setCompChoice(null);
        setResult(null);
    };

    if (userChoice) {
        return (
            <div style={{ padding: '8px', border: isDarkMode ? '1px solid #0f0' : '1px solid #ccc', borderRadius: '8px', maxWidth: '300px', background: isDarkMode ? 'rgba(0,255,0,0.05)' : 'rgba(0,0,0,0.02)' }}>
                <div style={{ marginBottom: '12px', fontSize: '16px' }}>
                    <div>You chose: {emojis[userChoice]} {userChoice}</div>
                    <div style={{ marginTop: '4px' }}>Bot chose: {emojis[compChoice!]} {compChoice}</div>
                </div>
                <div style={{ fontSize: '18px', fontWeight: 'bold', color: result?.includes('Win') ? '#4ade80' : result?.includes('Lose') ? '#ef4444' : isDarkMode ? '#ccc' : '#555' }}>
                    {result}
                </div>
                <button
                    onClick={resetGame}
                    style={{
                        marginTop: '16px',
                        padding: '4px 12px',
                        cursor: 'pointer',
                        background: 'transparent',
                        border: isDarkMode ? '1px solid #0f0' : '1px solid #333',
                        color: isDarkMode ? '#0f0' : '#333',
                        borderRadius: '4px'
                    }}
                >
                    Play Again
                </button>
            </div>
        );
    }

    return (
        <div>
            <div style={{ marginBottom: '8px', color: isDarkMode ? '#ccc' : '#555' }}>Choose your weapon:</div>
            <div style={{ display: 'flex', gap: '12px' }}>
                {choices.map(choice => (
                    <button
                        key={choice}
                        onClick={() => playGame(choice)}
                        style={{
                            padding: '8px 16px',
                            cursor: 'pointer',
                            fontSize: '20px',
                            background: isDarkMode ? 'rgba(0,255,0,0.1)' : '#fff',
                            border: isDarkMode ? '1px solid #0f0' : '1px solid #ccc',
                            borderRadius: '8px',
                            transition: 'transform 0.1s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    >
                        {emojis[choice]}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default RPS;
