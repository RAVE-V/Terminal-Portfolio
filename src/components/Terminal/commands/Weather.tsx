import React, { useState, useEffect } from 'react';

interface WeatherProps {
    isDarkMode: boolean;
}

const Weather: React.FC<WeatherProps> = ({ isDarkMode }) => {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [weatherData, setWeatherData] = useState<any>(null);

    useEffect(() => {
        if (!navigator.geolocation) {
            setError('Geolocation is not supported by your browser.');
            setLoading(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    const { latitude, longitude } = position.coords;
                    const response = await fetch(
                        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
                    );
                    const data = await response.json();
                    setWeatherData(data.current_weather);
                    setLoading(false);
                } catch (err) {
                    setError('Failed to fetch weather data.');
                    setLoading(false);
                }
            },
            () => {
                setError('Unable to retrieve your location. Please allow location access.');
                setLoading(false);
            }
        );
    }, []);

    const getWeatherIcon = (code: number) => {
        if (code === 0) return '☀️'; // Clear sky
        if (code >= 1 && code <= 3) return '🌤️'; // Partly cloudy
        if (code >= 45 && code <= 48) return '🌫️'; // Fog
        if (code >= 51 && code <= 67) return '🌧️'; // Drizzle/Rain
        if (code >= 71 && code <= 77) return '❄️'; // Snow
        if (code >= 80 && code <= 82) return '🌧️'; // Rain showers
        if (code >= 95 && code <= 99) return '⛈️'; // Thunderstorm
        return '🌡️';
    };

    const getWeatherDesc = (code: number) => {
        if (code === 0) return 'Clear Sky';
        if (code >= 1 && code <= 3) return 'Partly Cloudy';
        if (code >= 45 && code <= 48) return 'Foggy';
        if (code >= 51 && code <= 67) return 'Raining';
        if (code >= 71 && code <= 77) return 'Snowing';
        if (code >= 80 && code <= 82) return 'Rain Showers';
        if (code >= 95 && code <= 99) return 'Thunderstorm';
        return 'Unknown';
    };

    if (loading) {
        return <div style={{ color: isDarkMode ? '#ccc' : '#555' }}>Locating and fetching weather data... 🛰️</div>;
    }

    if (error) {
        return <div style={{ color: '#ef4444' }}>{error}</div>;
    }

    return (
        <div style={{ color: isDarkMode ? '#0f0' : 'black', marginTop: '8px' }}>
            <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>
                <span style={{ borderBottom: isDarkMode ? '1px solid #0f0' : '1px solid black' }}>
                    Local Weather Report
                </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ fontSize: '32px' }}>
                    {getWeatherIcon(weatherData.weathercode)}
                </div>
                <div>
                    <div style={{ fontSize: '20px', fontWeight: 'bold' }}>
                        {weatherData.temperature}°C
                    </div>
                    <div style={{ fontSize: '14px', marginBottom: '4px' }}>
                        {getWeatherDesc(weatherData.weathercode)}
                    </div>
                    <div style={{ fontSize: '12px', opacity: 0.8, color: isDarkMode ? '#ccc' : '#666' }}>
                        Wind: {weatherData.windspeed} km/h
                    </div>
                </div>
            </div>

            <div style={{ fontSize: '10px', marginTop: '12px', opacity: 0.5, fontStyle: 'italic' }}>
                Data provided by Open-Meteo API
            </div>
        </div>
    );
};

export default Weather;
