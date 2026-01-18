import React, { useState, useEffect } from 'react';

const Jokes: React.FC<{ isDarkMode: boolean }> = ({ isDarkMode }) => {
    const [joke, setJoke] = useState<string>('Loading joke...');

    useEffect(() => {
        fetch('https://v2.jokeapi.dev/joke/Any?safe-mode')
            .then(res => res.json())
            .then(data => {
                if (data.type === 'single') {
                    setJoke(data.joke);
                } else {
                    setJoke(`${data.setup} ... ${data.delivery}`);
                }
            })
            .catch(() => setJoke('Failed to fetch joke.'));
    }, []);

    return <div style={{ color: isDarkMode ? '#0f0' : 'black' }}>{joke}</div>;
};

export default Jokes;
