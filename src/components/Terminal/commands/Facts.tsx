import React, { useState, useEffect } from 'react';

const Facts: React.FC<{ isDarkMode: boolean }> = ({ isDarkMode }) => {
    const [fact, setFact] = useState<string>('Loading fact...');

    useEffect(() => {
        fetch('https://uselessfacts.jsph.pl/random.json?language=en')
            .then(res => res.json())
            .then(data => setFact(data.text))
            .catch(() => setFact('Failed to fetch fact.'));
    }, []);

    return <div style={{ color: isDarkMode ? '#0f0' : 'black' }}>{fact}</div>;
};

export default Facts;
