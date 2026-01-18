import React, { useState, useEffect } from 'react';

const Quotes: React.FC<{ isDarkMode: boolean }> = ({ isDarkMode }) => {
    const [quote, setQuote] = useState<{ text: string, author: string } | null>(null);

    useEffect(() => {
        // Using a reliable public API for quotes
        fetch('https://api.allorigins.win/get?url=' + encodeURIComponent('https://zenquotes.io/api/random'))
            .then(res => res.json())
            .then(data => {
                const parsed = JSON.parse(data.contents);
                setQuote({ text: parsed[0].q, author: parsed[0].a });
            })
            .catch(() => setQuote({ text: 'The only limit to our realization of tomorrow is our doubts of today.', author: 'Franklin D. Roosevelt' }));
    }, []);

    if (!quote) return <div style={{ color: isDarkMode ? '#0f0' : 'black' }}>Loading quote...</div>;

    return (
        <div style={{ color: isDarkMode ? '#0f0' : 'black' }}>
            <p style={{ fontStyle: 'italic', marginBottom: '4px' }}>&quot;{quote.text}&quot;</p>
            <p style={{ textAlign: 'right', fontSize: '12px', opacity: 0.8 }}>— {quote.author}</p>
        </div>
    );
};

export default Quotes;
