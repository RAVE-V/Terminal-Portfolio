import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { content } from '../../data/content';
import { COMMANDS, type CommandDef } from './commands/commandList';
import Timer from './commands/Timer';
import Stopwatch from './commands/Stopwatch';
import Dice from './commands/Dice';
import RPS from './commands/RPS';
import Weather from './commands/Weather';
import Hibp from './commands/Hibp';
import VirusTotal from './commands/VirusTotal';
import Whois from './commands/Whois';
import Jokes from './commands/Jokes';
import Facts from './commands/Facts';
import Quotes from './commands/Quotes';
import Hash from './commands/Hash';
import Base64 from './commands/Base64';
import AsciiGenerator from './commands/AsciiGenerator';
import Encoder from './commands/Encoder';
import Decoder from './commands/Decoder';



import SystemDetails from './SystemDetails';

interface CommandHistory {
    cmd: string;
    output: React.ReactNode;
}

const Terminal: React.FC = () => {
    const { toggleMode } = useTheme();
    const [input, setInput] = useState('');
    const [history, setHistory] = useState<CommandHistory[]>([]);
    const [time, setTime] = useState(new Date());
    const [isDarkMode, setIsDarkMode] = useState(true); // Default to dark mode
    const inputRef = useRef<HTMLInputElement>(null);
    const endRef = useRef<HTMLDivElement>(null);
    const [userLocation, setUserLocation] = useState(content.profile.location);
    const [userIp, setUserIp] = React.useState<string>('Unknown');
    const [weatherTemp, setWeatherTemp] = React.useState<string | null>(null);
    const [showSysInfo, setShowSysInfo] = React.useState(false);
    const [suggestions, setSuggestions] = useState<CommandDef[]>([]);
    const [historyIndex, setHistoryIndex] = useState(-1);
    const [startTime] = useState(new Date());

    // Filter suggestions based on input
    useEffect(() => {
        const trimmed = input.trim().toLowerCase();
        if (!trimmed) {
            setSuggestions([]);
            return;
        }
        const matches = COMMANDS.filter(c => c.command.startsWith(trimmed));
        setSuggestions(matches);
    }, [input]);

    // Logging Helper
    const logEvent = async (event: string, data: Record<string, unknown> = {}) => {
        try {
            // Only log in production or if explicitly testing
            if (window.location.hostname === 'localhost') return;

            await fetch('/api/log', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ event, data })
            });
        } catch {
            // fail silently
        }
    };

    // Fetch IP Location and Weather
    React.useEffect(() => {
        const fetchLocationAndWeather = async () => {
            try {
                // 1. Fetch Location from IP
                const ipRes = await fetch('https://ipapi.co/json/');
                const ipData = await ipRes.json();

                if (ipData.city && ipData.country_code) {
                    setUserLocation(`${ipData.city}, ${ipData.country_code}`);
                    if (ipData.ip) setUserIp(ipData.ip);

                    // 2. Fetch Weather using Lat/Lon from IP data
                    if (ipData.latitude && ipData.longitude) {
                        try {
                            const weatherRes = await fetch(
                                `https://api.open-meteo.com/v1/forecast?latitude=${ipData.latitude}&longitude=${ipData.longitude}&current_weather=true`
                            );
                            const weatherData = await weatherRes.json();
                            if (weatherData.current_weather) {
                                setWeatherTemp(`${Math.round(weatherData.current_weather.temperature)}°C`);
                            }
                        } catch {
                            // Silently fail for weather request
                        }
                    }
                }
            } catch (error) {
                console.error('Error fetching location/weather:', error);
            }
        };

        fetchLocationAndWeather();

        // Log Session Start
        logEvent('SESSION_START', {
            screen: `${window.screen.width}x${window.screen.height}`,
            referrer: document.referrer
        });
    }, [isDarkMode]);

    // ... (state lines)

    // ... (footer lines)


    // Timer for top bar
    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);




    const [isShuttingDown, setIsShuttingDown] = useState(false);
    const [shutdownMessages, setShutdownMessages] = useState<string[]>([]);
    const [isSuspended, setIsSuspended] = useState(false);
    const [isResuming, setIsResuming] = useState(false);
    const [resumeProgress, setResumeProgress] = useState(0);
    const [resumeMessages, setResumeMessages] = useState<string[]>([]);

    const handlePowerOff = () => {
        setIsShuttingDown(true);
        setShutdownMessages([]);

        const messages = [
            '[ OK ] Stopping Network Manager...',
            '[ OK ] Disconnecting active network interfaces...',
            '[ OK ] Stopping User Sessions...',
            '[ OK ] Terminating background services...',
            '[ OK ] Stopping System Logging...',
            '[ OK ] Stopping Authorization Manager...',
            '[ OK ] Saving system clock...',
            '[ OK ] Unmounting /home...',
            '[ OK ] Unmounting /var...',
            '[ OK ] Disabling Swap...',
            '[ OK ] All file systems unmounted.',
            '[ OK ] Powering off.',
        ];

        // Display shutdown messages sequentially
        messages.forEach((msg, index) => {
            setTimeout(() => {
                setShutdownMessages(prev => [...prev, msg]);

                // After last message, transition to suspended state
                if (index === messages.length - 1) {
                    setTimeout(() => {
                        setIsShuttingDown(false);
                        setIsSuspended(true);
                    }, 500);
                }
            }, index * 150);
        });
    };

    const handleResume = () => {
        setIsResuming(true);
        setResumeMessages([]);
        setResumeProgress(0);

        const messages = [
            '[SYSTEM] Resuming Network Manager...',
            '[NETWORK] Connection restored',
            '[DEVICE] Filesystems mounted',
            '[SECURITY] Firewalls active',
        ];

        // Display resume messages
        messages.forEach((msg, index) => {
            setTimeout(() => {
                setResumeMessages(prev => [...prev, msg]);
            }, index * 300);
        });

        // Animate progress bar
        const progressInterval = setInterval(() => {
            setResumeProgress(prev => {
                if (prev >= 100) {
                    clearInterval(progressInterval);
                    setTimeout(() => {
                        setIsSuspended(false);
                        setIsResuming(false);
                        setResumeMessages([]);
                        setResumeProgress(0);
                    }, 300);
                    return 100;
                }
                return prev + 2;
            });
        }, 30);
    };

    useEffect(() => {
        document.body.classList.add('terminal-mode');
        document.body.classList.remove('gui-mode');
        inputRef.current?.focus();

        // Initial banner with logo - update when dark mode changes
        const banner = {
            cmd: '',
            output: (
                <div style={{ marginBottom: '32px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                        {/* Logo ASCII Art */}
                        <div className="logo-ascii" style={{
                            flexShrink: 0,
                            maxWidth: '100%',
                            overflowX: 'auto',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'flex-start',
                        }}>
                            <pre style={{ fontFamily: 'monospace', fontSize: '1.5px', fontWeight: 'bold', lineHeight: 1.05, color: isDarkMode ? '#0f0' : 'black', margin: 0, letterSpacing: '-0.1em', maxWidth: '100%', overflowX: 'auto' }}>{`
                        @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@ .
                        *%@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%*
                               :@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@:
                               .-@@@@@@@@@@@@=-:----------------------------@@@@@@@@@@@@-.
                               .:@@@@@@@@@@@@..                            .@@@@@@@@@@@@:.
                               .:@@@@@@@@@@@@:                             .@@@@@@@@@@@@:.
                               .:@@@@@@@@@@@@:                             .@@@@@@@@@@@@:.              
       @@@@@@@@@@@@@@@@@@@@@*  .:@@@@@@@@@@@@:                             .@@@@@@@@@@@@..  +@@@@@@@@@@@@@@@@@@@@@
       =@@@@@@@@@@@@:-@@@@@@@@+ :@@@@@@@@@@@@:                             .@@@@@@@@@@.   +@@@@@@@@-:@@@@@@@@@@@@=
      .:@@@@@@@@@@@@:. -@@@@@@@@#@@@@@@@@@@@@:                             .@@@@@@@@.   +@@@@@@@@- .:@@@@@@@@@@@@-.
      .:@@@@@@@@@@@@:.  .-@@@@@@@@@@@@@@@@@@@:                             .@@@@@@:.  +@@@@@@@@=   .:@@@@@@@@@@@@:.
      .:@@@@@@@@@@@@:.     =@@@@@@@@@@@@@@@@@:                             .@@@@:   +@@@@@@@@-      :@@@@@@@@@@@@:.
      .:@@@@@@@@@@@@:.       -@@@@@@@@@@@@@@@:                             :@@.   =@@@@@@@@-        .@@@@@@@@@@@@:.
      .:@@@@@@@@@@@@:.      .  -@@@@@@@@@@@@@:                             .-  .+@@@@@@@@=          .@@@@@@@@@@@@:.
      .:@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:                                +@@@@@@@@-            .@@@@@@@@@@@@:.
      .:@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:                              +@@@@@@@@-              .@@@@@@@@@@@@:.
      .:@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:                            +@@@@@@@@:                .@@@@@@@@@@@@:.
      .:@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:                          *@@@@@@@@-                  .@@@@@@@@@@@@:.
      .:@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:.  @*                 . *@@@@@@@@-.                   .@@@@@@@@@@@@:.
      .:@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:   @@@*               *@@@@@@@@:                      .@@@@@@@@@@@@:.
      .:@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:   @@@@@*           *@@@@@@@@:                        .@@@@@@@@@@@@:.
      .:@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:   @@@@@@@*      .*@@@@@@@@-                          .@@@@@@@@@@@@:.
      .:@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:.  :@@@@@@@@*   *@@@@@@@@-                            .@@@@@@@@@@@@:.
      .:@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:     -@@@@@@@@%@@@@@@@@-                              .@@@@@@@@@@@@:.
      .:@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:.      :@@@@@@@@@@@@@-                                .@@@@@@@@@@@@:.
      .:@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:         -@@@@@@@@@-                                  .@@@@@@@@@@@@:.
      .:@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:           -@@@@@@@@*                                 .@@@@@@@@@@@@:.
      .:@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:             .@@@@@@@@*                               .@@@@@@@@@@@@:.
      .:@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:               .@@@@@@@@# .                           .@@@@@@@@@@@@:.
      .:@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:                 :@@@@@@@@*                           .@@@@@@@@@@@@:.
      .:@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:                 . -@@@@@@@@# .                       .@@@@@@@@@@@@:.
      .:@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:                 .   .@@@@@@@@#                       .@@@@@@@@@@@@:.
      .:@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:                       -@@@@@@@@*                     .@@@@@@@@@@@@:.
      .:@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:                         -@@@@@@@@#.                  .@@@@@@@@@@@@:.
      .:@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:                           :@@@@@@@@*                 .@@@@@@@@@@@@:.
      .:@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:                             -@@@@@@@@*.              .@@@@@@@@@@@@:.
      .:@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:                            ..@@@@@@@@@@#             .@@@@@@@@@@@@:.
      .:@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:                             .@@@@@@@@@@@@:           .@@@@@@@@@@@@:.
      .:@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:                             .@@@@@@@@@@@@:.          .@@@@@@@@@@@@-.
      .:@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:                             .@@@@@@@@@@@@:.          .@@@@@@@@@@@@-.
       =@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:                             .@@@@@@@@@@@@:.          .@@@@@@@@@@@@=
     . @@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:                             .@@@@@@@@@@@@:.          .@@@@@@@@@@@@@
     :@@@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:                             .@@@@@@@@@@@@:.          .@@@@@@@@@@@@@@:
   .%@@@@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:                             .@@@@@@@@@@@@:.          .@@@@@@@@@@@@@@@%.
    +@@@@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:                             .@@@@@@@@@@@@:.          .@@@@@@@@@@@@@@@+
     .*@@@@@@@@@@@@@:.         .:@@@@@@@@@@@@:                             .@@@@@@@@@@@@:.          .@@@@@@@@@@@@@*
      . *@@@@@@@@@@@:.         .:@@@@@@@@@@@@:                             .@@@@@@@@@@@@:.          .@@@@@@@@@@@#
         .#@@@@@@@@@:.         .:@@@@@@@@@@@@:                             .@@@@@@@@@@@@:.          .@@@@@@@@@%.
          ..@@@@@@@@:.         .:@@@@@@@@@@@@:                             .@@@@@@@@@@@@:.          .@@@@@@@@.
        .   ..@@@@@@:.         .:@@@@@@@@@@@@:                             .@@@@@@@@@@@@:.          .@@@@@%:.
               .@@@@:          .:@@@@@@@@@@@@:                             .@@@@@@@@@@@@:.          .@@@@..
                 :@@:          .:@@@@@@@@@@@@:                             .@@@@@@@@@@@@:.         .:@@-
                   +:          .:@@@@@@@@@@@@:                             .@@@@@@@@@@@@:.         .:= .
                               .-@@@@@@@@@@@@:                             .@@@@@@@@@@@@=.
                                %@@@@@@@@@@@@:                             .@@@@@@@@@@@@%
                               %@@@@@@@@@@@@@:                             .@@@@@@@@@@@@@%
                             =@@@@@@@@@@@@@@@:                             .@@@@@@@@@@@@@@@=
                            .%@@@@@@@@@@@@@@@:                             .@@@@@@@@@@@@@@@%.
                             ..@@@@@@@@@@@@@@:                             .@@@@@@@@@@@@@@:.
                                -@@@@@@@@@@@@:                             .@@@@@@@@@@@@-.
                                 .=@@@@@@@@@@:                             .@@@@@@@@@@=   .
                                 . .+@@@@@@@@:                             .@@@@@@@@+
                                      *@@@@@@:                             .@@@@@@#
                                       .#@@@@:                            ..@@@@#.
                                         .#@@:                             .@@%..
                                           .%:                             :%.
                    `}</pre>
                        </div>
                        {/* ASCII Name - One line style */}
                        <div className="ascii-full-name" style={{ fontWeight: 'bold', lineHeight: 1, whiteSpace: 'nowrap', overflow: 'hidden' }}>
                            <pre style={{
                                fontFamily: 'monospace',
                                letterSpacing: '0.05em',
                                fontSize: 'clamp(6px, 1.2vw, 10px)',
                                color: isDarkMode ? '#0f0' : 'black',
                                marginLeft: '16px',
                                textShadow: isDarkMode ? '0 0 5px rgba(0,255,0,0.5)' : 'none'
                            }}>{`
  ██████╗  █████╗ ██╗   ██╗██╗███████╗██╗  ██╗ █████╗ ███╗   ██╗██╗  ██╗███████╗██████╗     ███╗   ███╗ █████╗ ███╗   ██╗██╗██╗  ██╗ █████╗ ███╗   ██╗██████╗  █████╗ ███╗   ██╗
  ██╔══██╗██╔══██╗██║   ██║██║██╔════╝██║  ██║██╔══██╗████╗  ██║██║ ██╔╝██╔════╝██╔══██╗    ████╗ ████║██╔══██╗████╗  ██║██║██║ ██╔╝██╔══██╗████╗  ██║██╔══██╗██╔══██╗████╗  ██║
  ██████╔╝███████║██║   ██║██║███████╗███████║███████║██╔██╗ ██║█████╔╝ █████╗  ██████╔╝    ██╔████╔██║███████║██╔██╗ ██║██║█████╔╝ ███████║██╔██╗ ██║██║  ██║███████║██╔██╗ ██║
  ██╔══██╗██╔══██║╚██╗ ██╔╝██║╚════██║██╔══██║██╔══██║██║╚██╗██║██╔═██╗ ██╔══╝  ██╔══██╗    ██║╚██╔╝██║██╔══██║██║╚██╗██║██║██╔═██╗ ██╔══██║██║╚██╗██║██║  ██║██╔══██║██║╚██╗██║
  ██║  ██║██║  ██║ ╚████╔╝ ██║███████║██║  ██║██║  ██║██║ ╚████║██║  ██╗███████╗██║  ██║    ██║ ╚═╝ ██║██║  ██║██║ ╚████║██║██║  ██╗██║  ██║██║ ╚████║██████╔╝██║  ██║██║ ╚████║
  ╚═╝  ╚═╝╚═╝  ╚═╝  ╚═══╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝    ╚═╝     ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═══╝
                    `}</pre>
                        </div>
                    </div>
                    <div style={{ fontSize: '16px', color: isDarkMode ? '#0f0' : 'black' }}>Welcome to Ravishanker's Terminal Portfolio</div>
                    <div style={{ marginTop: '8px', fontSize: '14px', color: isDarkMode ? '#ccc' : '#666' }}>Type <span style={{ color: isDarkMode ? '#0f0' : 'black', fontWeight: '600' }}>'?'</span> or <span style={{ color: isDarkMode ? '#0f0' : 'black', fontWeight: '600' }}>'help'</span> to view a list of available commands.</div>
                </div>
            )
        };

        // Update or create the banner
        setHistory(prev => {
            if (prev.length === 0) {
                return [banner];
            } else {
                // Replace the first item (banner) with updated colors
                return [banner, ...prev.slice(1)];
            }
        });
    }, [isDarkMode]);

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [history]);


    const handleCommand = (cmd: string) => {
        const trimmedCmd = cmd.trim();
        if (!trimmedCmd) return;

        const parts = trimmedCmd.split(' ');
        const mainCommand = parts[0].toLowerCase();
        const args = parts.slice(1);

        // Log Command Usage (excluding sensitive inputs if any, but simplified here)
        if (mainCommand) logEvent('COMMAND_EXEC', { cmd: mainCommand, args: args.join(' ') });

        let output: React.ReactNode = '';

        switch (mainCommand) {
            case 'help':
            case '?':
                output = (
                    <div style={{ marginTop: '8px' }}>
                        <div style={{ color: isDarkMode ? '#0f0' : 'black', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600' }}>
                            <span>💡</span>
                            <span>Terminal Help Menu:</span>
                        </div>

                        {/* Dynamic categories */}
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                            columnGap: '32px',
                            rowGap: '16px',
                        }}>
                            {['Profile', 'System', 'Utility', 'Encoding', 'Interactive', 'Security'].map(cat => (
                                <div key={cat}>
                                    <div style={{
                                        color: cat === 'Profile' ? '#2563eb' :
                                            cat === 'System' ? '#7c3aed' :
                                                cat === 'Utility' ? '#059669' :
                                                    cat === 'Encoding' ? '#f59e0b' :
                                                        cat === 'Interactive' ? '#dc2626' : '#ef4444',
                                        fontWeight: '600',
                                        fontSize: '13px',
                                        marginBottom: '6px',
                                        borderBottom: '1px solid currentColor',
                                        width: 'fit-content',
                                        paddingRight: '12px'
                                    }}>
                                        {cat} Commands:
                                    </div>
                                    <div style={{
                                        display: 'grid',
                                        gridTemplateColumns: '1fr 1fr',
                                        columnGap: '12px',
                                        fontSize: '12px',
                                        color: isDarkMode ? '#0f0' : 'black',
                                        paddingLeft: '4px'
                                    }}>
                                        {COMMANDS.filter(c => c.category === cat).map(c => (
                                            <div key={c.command} style={{ cursor: 'pointer', transition: 'all 0.2s', marginBottom: '2px' }}
                                                title={c.description}
                                                onClick={() => { setInput(c.command); inputRef.current?.focus(); }}
                                                onMouseEnter={(e) => e.currentTarget.style.fontWeight = '600'}
                                                onMouseLeave={(e) => e.currentTarget.style.fontWeight = '400'}>
                                                {c.command}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div >
                );
                break;

            case 'about':
                output = (
                    <div style={{ maxWidth: '768px' }}>
                        <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '12px', color: isDarkMode ? '#0f0' : 'black' }}>{content.profile.name}</h3>
                        <p style={{ marginBottom: '8px', fontStyle: 'italic', color: isDarkMode ? '#ccc' : '#555' }}>&quot;{content.profile.tagline}&quot;</p>
                        <p style={{ color: isDarkMode ? '#ccc' : '#333', lineHeight: '1.6' }}>{content.profile.bio}</p>
                    </div>
                );
                break;

            case 'whoami':
                output = (
                    <div style={{ color: isDarkMode ? '#0f0' : 'black' }}>
                        <div style={{ marginBottom: '4px' }}><span style={{ color: isDarkMode ? '#999' : '#666' }}>Username:</span> visitor</div>
                        <div style={{ marginBottom: '4px' }}><span style={{ color: isDarkMode ? '#999' : '#666' }}>OS:</span> {navigator.platform}</div>
                        <div><span style={{ color: isDarkMode ? '#999' : '#666' }}>Browser:</span> {navigator.userAgent.split(' ').slice(-2).join(' ')}</div>
                    </div>
                );
                break;

            case 'time': {
                const now = new Date();
                output = (
                    <div style={{ color: isDarkMode ? '#0f0' : 'black' }}>
                        <div style={{ marginBottom: '4px' }}><span style={{ color: isDarkMode ? '#999' : '#666' }}>Usage:</span> time: &lt;seconds&gt; | &lt;hh:mm:ss&gt;</div>
                        <div style={{ marginTop: '8px' }}>{now.toLocaleTimeString()}</div>
                    </div>
                );
                break;
            }

            case 'experience':
                output = (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '896px' }}>
                        {content.experience.map((exp, i) => (
                            <div key={i} style={{ borderLeft: '2px solid #ccc', paddingLeft: '16px' }}>
                                <div style={{ marginBottom: '4px' }}>
                                    <span style={{ fontWeight: 'bold', color: isDarkMode ? '#0f0' : 'black', fontSize: '18px' }}>{exp.role}</span>
                                </div>
                                <div style={{ color: isDarkMode ? '#ccc' : '#555', fontSize: '14px', marginBottom: '8px' }}>@ {exp.company}</div>
                                <div style={{ fontSize: '12px', color: isDarkMode ? '#999' : '#888', marginBottom: '8px' }}>{exp.period}</div>
                                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                    {exp.details.map((detail, j) => (
                                        <li key={j} style={{ fontSize: '14px', color: isDarkMode ? '#ccc' : '#555', display: 'flex', alignItems: 'flex-start', marginBottom: '4px' }}>
                                            <span style={{ marginRight: '8px', color: isDarkMode ? '#0f0' : 'black' }}>→</span>
                                            <span>{detail}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                );
                break;

            case 'projects':
                output = (
                    <div style={{ color: isDarkMode ? '#0f0' : 'black' }}>
                        <p style={{ marginBottom: '8px' }}>Check out my projects on <a href="https://github.com/RAVE-V" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', color: '#2563eb' }}>GitHub</a></p>
                        <p style={{ color: isDarkMode ? '#ccc' : '#666', fontSize: '14px' }}>Type <span style={{ color: isDarkMode ? '#0f0' : 'black', fontWeight: '600' }}>github</span> to open my profile.</p>
                    </div>
                );
                break;

            case 'skills':
            case 'stack':
                output = (
                    <div style={{ maxWidth: '768px' }}>
                        <div style={{ marginBottom: '16px' }}>
                            <div style={{ marginBottom: '12px', fontWeight: 'bold', color: isDarkMode ? '#0f0' : 'black', fontSize: '18px', borderBottom: isDarkMode ? '1px solid #0f0' : '1px solid #ccc', paddingBottom: '8px' }}>🎓 Certifications</div>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '8px' }}>
                                {content.certifications.map((cert, i) => (
                                    <div key={i} style={{ fontSize: '14px', color: '#333', display: 'flex', alignItems: 'flex-start', backgroundColor: 'rgba(0,0,0,0.05)', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}>
                                        <span style={{ marginRight: '8px', color: '#16a34a', marginTop: '2px' }}>✓</span>
                                        <span>{cert}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                );
                break;



            case 'weather':
                output = <Weather isDarkMode={isDarkMode} />;
                break;

            case 'theme':
                setIsDarkMode(!isDarkMode);
                output = <div style={{ color: '#16a34a' }}>✓ Theme switched to {isDarkMode ? 'Light' : 'Dark'} mode.</div>;
                break;

            case 'timer':
                if (args.length === 0) {
                    output = (
                        <div style={{ color: isDarkMode ? '#ccc' : '#555' }}>
                            <div>Usage: timer &lt;seconds&gt;</div>
                            <div style={{ fontSize: '12px', marginTop: '4px', opacity: 0.8 }}>Example: timer 60</div>
                        </div>
                    );
                } else {
                    const seconds = parseInt(args[0]);
                    if (isNaN(seconds)) {
                        output = <div style={{ color: '#ef4444' }}>Invalid duration. Please enter a number in seconds.</div>;
                    } else {
                        output = <Timer initialSeconds={seconds} isDarkMode={isDarkMode} />;
                    }
                }
                break;

            case 'stopwatch':
                output = <Stopwatch isDarkMode={isDarkMode} />;
                break;

            case 'pomodoro': {
                const minutes = parseInt(args[0]) || 25;
                output = (
                    <div>
                        <div style={{ color: isDarkMode ? '#0f0' : 'black', marginBottom: '4px' }}>
                            Pomodoro Session: {minutes} minutes
                        </div>
                        <Timer initialSeconds={minutes * 60} isDarkMode={isDarkMode} />
                    </div>
                );
                break;
            }


            case 'dice':
                output = <Dice isDarkMode={isDarkMode} />;
                break;

            case 'rps':
                output = <RPS isDarkMode={isDarkMode} />;
                break;

            case 'contact':
            case 'social':
                output = (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '12px', maxWidth: '640px' }}>
                        {content.socials.map((social, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', backgroundColor: 'rgba(0,0,0,0.05)', padding: '12px', borderRadius: '4px', border: '1px solid #ccc' }}>
                                <span style={{ color: '#666', fontSize: '12px', textTransform: 'uppercase', fontWeight: '600', width: '80px' }}>{social.platform}</span>
                                <a href={social.url} target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb', fontSize: '14px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1, textDecoration: 'none' }}>
                                    {social.url.replace('https://', '').replace('http://', '').replace('mailto:', '')}
                                </a>
                            </div>
                        ))}
                    </div>
                );
                break;

            case 'hibp':
                if (args.length === 0) {
                    output = (
                        <div style={{ color: '#ef4444' }}>
                            <div>Usage: hibp &lt;email&gt;</div>
                            <div style={{ fontSize: '12px', marginTop: '4px', opacity: 0.8 }}>Check if your email has been compromised.</div>
                        </div>
                    );
                } else {
                    output = <Hibp email={args[0]} isDarkMode={isDarkMode} />;
                }
                break;

            case 'vt':
                if (args.length === 0) {
                    output = (
                        <div style={{ color: isDarkMode ? '#aaa' : '#555' }}>
                            Usage: <span style={{ color: '#0f0' }}>vt &lt;url&gt;</span>
                            <br />
                            Example: vt google.com
                        </div>
                    );
                } else {
                    const url = args.join(' ');
                    output = <VirusTotal url={url} isDarkMode={isDarkMode} />;
                }
                break;

            case 'whois':
                if (args.length === 0) {
                    output = (
                        <div style={{ color: isDarkMode ? '#aaa' : '#555' }}>
                            Usage: <span style={{ color: '#0f0' }}>whois &lt;domain/ip&gt;</span>
                            <br />
                            Example: whois google.com
                        </div>
                    );
                } else {
                    const domain = args[0];
                    output = <Whois domain={domain} isDarkMode={isDarkMode} />;
                }
                break;

            case 'github':
            case 'repo':
                window.open('https://github.com/RAVE-V', '_blank');
                output = <div style={{ color: '#16a34a', fontWeight: '600' }}>✓ Opening GitHub profile in new tab...</div>;
                break;

            case 'date':
                output = <div style={{ color: isDarkMode ? '#0f0' : 'black' }}>{new Date().toDateString()}</div>;
                break;

            case 'gui':
                toggleMode();
                output = <div style={{ color: '#16a34a', fontWeight: '600' }}>⟳ Switch to graphical interface...</div>;
                break;

            case 'clear':
            case 'reset':
                // Keep only the first item (initial banner) and clear the rest
                setHistory(prev => prev.length > 0 ? [prev[0]] : []);
                return;

            case '':
                return;

            case 'uptime': {
                const diff = Math.floor((new Date().getTime() - startTime.getTime()) / 1000);
                const hrs = Math.floor(diff / 3600);
                const mins = Math.floor((diff % 3600) / 60);
                const secs = diff % 60;
                output = <div style={{ color: isDarkMode ? '#0f0' : 'black' }}>Terminal has been running for: {hrs}h {mins}m {secs}s</div>;
                break;
            }

            case 'history':
                output = (
                    <div style={{ color: isDarkMode ? '#0f0' : 'black' }}>
                        {history.filter(h => h.cmd).map((h, i) => (
                            <div key={i}>{i + 1}  {h.cmd}</div>
                        ))}
                    </div>
                );
                break;

            case 'echo':
                output = <div style={{ color: isDarkMode ? '#0f0' : 'black' }}>{args.join(' ')}</div>;
                break;

            case 'sysinfo':
                output = (
                    <div style={{ color: isDarkMode ? '#0f0' : 'black' }}>
                        <div><span style={{ color: isDarkMode ? '#999' : '#666' }}>OS:</span> {navigator.platform}</div>
                        <div><span style={{ color: isDarkMode ? '#999' : '#666' }}>Browser:</span> {navigator.userAgent}</div>
                        <div><span style={{ color: isDarkMode ? '#999' : '#666' }}>Language:</span> {navigator.language}</div>
                        <div><span style={{ color: isDarkMode ? '#999' : '#666' }}>Screen:</span> {window.screen.width}x{window.screen.height}</div>
                        <div><span style={{ color: isDarkMode ? '#999' : '#666' }}>IP:</span> {userIp}</div>
                        <div><span style={{ color: isDarkMode ? '#999' : '#666' }}>Location:</span> {userLocation}</div>
                    </div>
                );
                break;

            case 'joke':
                output = <Jokes isDarkMode={isDarkMode} />;
                break;

            case 'fact':
                output = <Facts isDarkMode={isDarkMode} />;
                break;

            case 'quote':
                output = <Quotes isDarkMode={isDarkMode} />;
                break;

            case 'password': {
                const len = parseInt(args[0]) || 12;
                const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
                let retVal = "";
                for (let i = 0; i < len; ++i) {
                    retVal += charset.charAt(Math.floor(Math.random() * charset.length));
                }
                output = <div style={{ color: isDarkMode ? '#0f0' : 'black' }}>Generated Password: <span style={{ color: '#ef4444' }}>{retVal}</span></div>;
                break;
            }

            case 'google':
                if (args.length === 0) {
                    output = <div style={{ color: '#ef4444' }}>Usage: google &lt;query&gt;</div>;
                } else {
                    window.open(`https://www.google.com/search?q=${encodeURIComponent(args.join(' '))}`, '_blank');
                    output = <div style={{ color: '#16a34a' }}>✓ Searching Google for "{args.join(' ')}"...</div>;
                }
                break;

            case 'ip':
                output = <div style={{ color: isDarkMode ? '#0f0' : 'black' }}>Your public IP is: <span style={{ color: '#2563eb' }}>{userIp}</span></div>;
                break;


            case 'math':
                try {
                    // Simple evaluation for expressions with strict validation
                    const expression = args.join('');
                    // Strict whitelist: only allow numbers, basic operators, parentheses, decimal points, and spaces
                    if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
                        throw new Error('Invalid characters');
                    }
                    // Additional check: prevent empty expressions
                    if (!expression.trim()) {
                        throw new Error('Empty expression');
                    }
                    // Use Function constructor instead of eval for better isolation
                    // Note: Still has risks but more contained than direct eval
                    const safeEval = new Function('return ' + expression);
                    const res = safeEval();
                    output = <div style={{ color: isDarkMode ? '#0f0' : 'black' }}>{expression} = <span style={{ color: '#16a34a' }}>{res}</span></div>;
                } catch {
                    output = <div style={{ color: '#ef4444' }}>Invalid expression. Use only numbers and operators (+, -, *, /, (, )).</div>;
                }
                break;

            case 'base64':
                if (args.length < 2) {
                    output = (
                        <div style={{ color: '#ef4444' }}>
                            Usage: base64 &lt;encode|decode&gt; &lt;text&gt;
                        </div>
                    );
                } else {
                    const mode = args[0].toLowerCase() as 'encode' | 'decode';
                    const text = args.slice(1).join(' ');
                    output = <Base64 mode={mode} text={text} isDarkMode={isDarkMode} />;
                }
                break;

            case 'hash':
                if (args.length < 2) {
                    output = (
                        <div style={{ color: '#ef4444' }}>
                            Usage: hash &lt;sha1|sha256|sha512&gt; &lt;text&gt;
                        </div>
                    );
                } else {
                    const algorithm = args[0].toLowerCase();
                    const text = args.slice(1).join(' ');
                    output = <Hash algorithm={algorithm} text={text} isDarkMode={isDarkMode} />;
                }
                break;

            case 'encode':
                if (args.length < 2) {
                    output = (
                        <div style={{ color: '#ef4444' }}>
                            Usage: encode &lt;type&gt; &lt;text&gt;
                            <div style={{ fontSize: '12px', marginTop: '4px' }}>
                                Types: url, html, hex, binary, rot13, unicode, morse
                            </div>
                        </div>
                    );
                } else {
                    const encodeType = args[0].toLowerCase();
                    const text = args.slice(1).join(' ');
                    output = <Encoder type={encodeType} text={text} isDarkMode={isDarkMode} />;
                }
                break;

            case 'decode':
                if (args.length < 2) {
                    output = (
                        <div style={{ color: '#ef4444' }}>
                            Usage: decode &lt;type&gt; &lt;text&gt;
                            <div style={{ fontSize: '12px', marginTop: '4px' }}>
                                Types: url, html, hex, binary, rot13, unicode, morse
                            </div>
                        </div>
                    );
                } else {
                    const decodeType = args[0].toLowerCase();
                    const text = args.slice(1).join(' ');
                    output = <Decoder type={decodeType} text={text} isDarkMode={isDarkMode} />;
                }
                break;

            case 'ascii':
                if (args.length === 0) {
                    output = <div style={{ color: '#ef4444' }}>Usage: ascii &lt;text&gt;</div>;
                } else {
                    const text = args.join(' ');
                    output = <AsciiGenerator text={text} isDarkMode={isDarkMode} />;
                }
                break;



            default:
                output = (
                    <div style={{ color: '#dc2626' }}>
                        <span style={{ fontWeight: '600' }}>Command not found:</span> '{cmd}'
                        <div style={{ color: isDarkMode ? '#ccc' : '#666', fontSize: '14px', marginTop: '4px' }}>Type <span style={{ color: isDarkMode ? '#0f0' : 'black', fontWeight: '600' }}>'help'</span> or <span style={{ color: isDarkMode ? '#0f0' : 'black', fontWeight: '600' }}>'?'</span> for available commands.</div>
                    </div>
                );
        }

        setHistory(prev => [...prev, { cmd, output }]);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleCommand(input);
            setInput('');
            setHistoryIndex(-1);
            setSuggestions([]);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            const cmdHistory = history.filter(h => h.cmd).map(h => h.cmd);
            if (cmdHistory.length > 0) {
                const nextIndex = historyIndex < cmdHistory.length - 1 ? historyIndex + 1 : historyIndex;
                setHistoryIndex(nextIndex);
                setInput(cmdHistory[cmdHistory.length - 1 - nextIndex]);
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            const cmdHistory = history.filter(h => h.cmd).map(h => h.cmd);
            if (historyIndex > 0) {
                const nextIndex = historyIndex - 1;
                setHistoryIndex(nextIndex);
                setInput(cmdHistory[cmdHistory.length - 1 - nextIndex]);
            } else if (historyIndex === 0) {
                setHistoryIndex(-1);
                setInput('');
            }
        } else if (e.key === 'Tab') {
            e.preventDefault();
            if (suggestions.length > 0) {
                setInput(suggestions[0].command);
            }
        }
    };

    const formatTime = (date: Date) => {
        const month = date.toLocaleString('en-US', { month: 'short' });
        const day = date.getDate();
        const getDaySuffix = (day: number) => {
            if (day > 3 && day < 21) return 'th';
            switch (day % 10) {
                case 1: return 'st';
                case 2: return 'nd';
                case 3: return 'rd';
                default: return 'th';
            }
        };
        const year = date.getFullYear();
        const timeStr = date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        });
        return `${month} ${day}${getDaySuffix(day)}, ${year}  ${timeStr}`;
    };

    return (
        <div style={{
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: isDarkMode ? '#000' : '#f5f5f5',
            color: isDarkMode ? '#0f0' : 'black',
            fontFamily: 'monospace',
            overflow: 'hidden',
            position: 'relative',
            boxShadow: isDarkMode ? '0 0 50px rgba(0,255,0,0.2)' : '0 0 50px rgba(100,150,255,0.3)',
            transition: 'background-color 0.3s, color 0.3s, box-shadow 0.3s'
        }} onClick={() => inputRef.current?.focus()}>

            {/* Fixed Top Bar - DOES NOT SCROLL */}
            <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1000,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px 16px',
                background: isDarkMode ? 'linear-gradient(to bottom, rgba(0,0,0,0.8), rgba(0,0,0,0.6))' : 'linear-gradient(to bottom, rgba(219,234,254,0.5), rgba(219,234,254,0.3))',
                borderBottom: isDarkMode ? '1px solid rgba(0,255,0,0.3)' : '1px solid rgba(147,197,253,0.5)',
                fontSize: '12px',
                userSelect: 'none',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: isDarkMode ? '#ccc' : '#555' }}>
                    {/* Dark Mode Toggle */}
                    <div
                        onClick={() => setIsDarkMode(!isDarkMode)}
                        style={{
                            cursor: 'pointer',
                            width: '28px',
                            height: '28px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transform: `rotate(${isDarkMode ? 180 : 0}deg)`,
                            transition: 'all 0.3s ease-in-out',
                            opacity: 0.5, // Default dim
                            color: isDarkMode ? '#ccc' : '#555'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = `rotate(${isDarkMode ? 180 : 0}deg) scale(1.15)`;
                            e.currentTarget.style.opacity = '1';
                            e.currentTarget.style.color = isDarkMode ? '#fff' : '#000';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = `rotate(${isDarkMode ? 180 : 0}deg) scale(1)`;
                            e.currentTarget.style.opacity = '0.5';
                            e.currentTarget.style.color = isDarkMode ? '#ccc' : '#555';
                        }}
                    >
                        {isDarkMode ? (
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="5" />
                                <line x1="12" y1="1" x2="12" y2="3" />
                                <line x1="12" y1="21" x2="12" y2="23" />
                                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                                <line x1="1" y1="12" x2="3" y2="12" />
                                <line x1="21" y1="12" x2="23" y2="12" />
                                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                            </svg>
                        ) : (
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                            </svg>
                        )}
                    </div>
                    {/* Location and Weather - Dim by default, Bright on Hover */}
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            opacity: 0.5,
                            transition: 'opacity 0.3s',
                            cursor: 'default'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                        onMouseLeave={(e) => e.currentTarget.style.opacity = '0.5'}
                    >
                        <span>{userLocation}</span>
                        {weatherTemp && <span style={{ color: isDarkMode ? '#999' : '#999' }}>{weatherTemp}</span>}
                    </div>
                </div>
                <div style={{ fontWeight: '600', color: isDarkMode ? '#0f0' : '#333', letterSpacing: '0.025em' }}>
                    https://me.mindchain.space
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ color: isDarkMode ? '#0f0' : '#555' }}>
                        {formatTime(time)}
                    </div>
                    {/* System Info 'i' Button */}
                    <div
                        onClick={() => setShowSysInfo(true)}
                        style={{
                            cursor: 'pointer',
                            width: '18px',
                            height: '18px',
                            borderRadius: '50%',
                            border: isDarkMode ? '1px solid #0f0' : '1px solid #555',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '11px',
                            fontWeight: 'bold',
                            opacity: 0.5,
                            transition: 'all 0.3s',
                            color: isDarkMode ? '#0f0' : '#555'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.opacity = '1';
                            e.currentTarget.style.transform = 'scale(1.1)';
                            e.currentTarget.style.boxShadow = isDarkMode ? '0 0 8px rgba(0,255,0,0.5)' : '0 0 8px rgba(0,0,0,0.2)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.opacity = '0.5';
                            e.currentTarget.style.transform = 'scale(1)';
                            e.currentTarget.style.boxShadow = 'none';
                        }}
                    >
                        i
                    </div>
                </div>
            </div>

            {/* System Info Modal */}
            {showSysInfo && (
                <SystemDetails
                    isDarkMode={isDarkMode}
                    userLocation={userLocation}
                    userIp={userIp}
                    onClose={() => setShowSysInfo(false)}
                />
            )}

            {/* Main Terminal Area - SCROLLABLE (positioned between header and footer) */}
            <div
                style={{
                    flex: 1,
                    overflowY: 'auto',
                    padding: '48px 32px 32px 32px',
                    marginTop: '40px',
                    marginBottom: '32px'
                }}
            >
                <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
                    {history.map((item, i) => (
                        <div key={i} style={{ marginBottom: '16px' }}>
                            {item.cmd && (
                                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px', fontSize: '14px' }}>
                                    <span style={{ color: isDarkMode ? '#0f0' : 'black', marginRight: '8px', fontWeight: '600' }}>visitor@{content.profile.name.toLowerCase().replace(' ', '')}.me:~$</span>
                                    <span style={{ color: isDarkMode ? '#0f0' : 'black' }}>{item.cmd}</span>
                                </div>
                            )}
                            <div style={{ lineHeight: '1.6' }}>
                                {item.output}
                            </div>
                        </div>
                    ))}

                    <div style={{ display: 'flex', alignItems: 'center', marginTop: '24px' }}>
                        <span style={{ color: isDarkMode ? '#0f0' : 'black', marginRight: '8px', fontSize: '14px', fontWeight: '600' }}>visitor@{content.profile.name.toLowerCase().replace(' ', '')}.me:~$</span>
                        <input
                            ref={inputRef}
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            style={{
                                backgroundColor: 'transparent',
                                border: 'none',
                                outline: 'none',
                                color: isDarkMode ? '#0f0' : 'black',
                                flex: 1,
                                fontSize: '14px',
                                caretColor: isDarkMode ? '#0f0' : '#000'
                            }}
                            autoFocus
                            autoComplete="off"
                            spellCheck={false}
                        />
                    </div>

                    {/* Suggestions */}
                    {suggestions.length > 0 && (
                        <div style={{ marginTop: '8px', paddingLeft: '8px', borderLeft: isDarkMode ? '1px solid #333' : '1px solid #ccc' }}>
                            <div style={{ fontSize: '12px', color: isDarkMode ? '#666' : '#999', marginBottom: '8px', fontStyle: 'italic' }}>Suggestions:</div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                {suggestions.map((s, i) => (
                                    <div key={i} style={{ display: 'flex', gap: '24px', fontSize: '13px' }}>
                                        <span style={{ color: isDarkMode ? '#0f0' : 'black', fontWeight: '600', minWidth: '100px' }}>{s.command}</span>
                                        <span style={{ color: isDarkMode ? '#666' : '#999' }}>- {s.description}</span>
                                    </div>
                                ))}
                            </div>
                            <div style={{ fontSize: '11px', color: isDarkMode ? '#0f0' : 'black', opacity: 0.5, marginTop: '8px' }}>Press [Tab] to complete</div>
                        </div>
                    )}

                    <div ref={endRef} style={{ height: '80px' }} />
                </div>
            </div>

            {/* Fixed Footer - DOES NOT SCROLL */}
            <div style={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                zIndex: 1000,
                borderTop: isDarkMode ? '1px solid rgba(0,255,0,0.3)' : '1px solid rgba(147,197,253,0.5)',
                background: isDarkMode ? 'linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.6))' : 'linear-gradient(to top, rgba(219,234,254,0.5), rgba(219,234,254,0.3))',
                padding: '8px 16px',
                textAlign: 'center',
                fontSize: '10px',
                color: isDarkMode ? '#0f0' : '#555',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                userSelect: 'none',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                boxShadow: '0 -1px 3px rgba(0,0,0,0.1)'
            }}>
                {/* Left: Power Button */}
                <div
                    onClick={handlePowerOff}
                    style={{
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        transition: 'all 0.2s',
                        padding: '4px 8px',
                        borderRadius: '4px'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
                        e.currentTarget.style.color = '#ef4444';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.color = isDarkMode ? '#0f0' : '#555';
                    }}
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
                        <line x1="12" y1="2" x2="12" y2="12" />
                    </svg>
                    <span style={{ fontSize: '11px' }}>Power</span>
                </div>

                {/* Center: GUI/Terminal Toggle */}
                {/* Center: GUI/Terminal Toggle */}
                <div
                    onClick={toggleMode}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        background: isDarkMode ? 'rgba(255,255,255,0.1)' : '#e5e7eb',
                        borderRadius: '20px',
                        padding: '2px',
                        cursor: 'pointer',
                        border: isDarkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid #d1d5db',
                        transition: 'all 0.2s'
                    }}
                    title="Switch to GUI Mode"
                >
                    {/* Terminal (Active) */}
                    <div style={{
                        padding: '4px 12px',
                        borderRadius: '16px',
                        background: isDarkMode ? '#0f0' : '#ffffff',
                        color: isDarkMode ? '#000' : '#000000',
                        fontSize: '11px',
                        fontWeight: 'bold',
                        boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
                        transition: 'all 0.2s'
                    }}>
                        Terminal
                    </div>

                    {/* GUI (Inactive) */}
                    <div style={{
                        padding: '4px 12px',
                        color: isDarkMode ? '#888' : '#6b7280',
                        fontSize: '11px',
                        fontWeight: '600',
                        transition: 'all 0.2s'
                    }}
                        onMouseEnter={(e) => e.currentTarget.style.color = isDarkMode ? '#fff' : '#000'}
                        onMouseLeave={(e) => e.currentTarget.style.color = isDarkMode ? '#888' : '#6b7280'}
                    >
                        GUI
                    </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '10px' }}>© {new Date().getFullYear()} {content.profile.name}</span>
                </div>
            </div>

            {/* Shutdown Animation Overlay */}
            {isShuttingDown && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: '#000',
                    zIndex: 9999,
                    animation: 'shutdown 1.5s ease-in-out forwards',
                    pointerEvents: 'none'
                }}>
                    <style>{`
                        @keyframes shutdown {
                            0% { transform: scale(1, 1); opacity: 0; }
                            20% { transform: scale(1, 0.002); opacity: 1; }
                            50% { transform: scale(1, 0.002); opacity: 1; background: #fff; }
                            100% { transform: scale(0, 0); opacity: 1; background: #000; }
                        }
                    `}
                    </style>
                </div>
            )}

            {/* Shutdown Overlay */}
            {isShuttingDown && (
                <div style={{
                    position: 'fixed',
                    inset: 0,
                    zIndex: 9999,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'flex-start',
                    padding: '40px',
                    background: '#000',
                    fontFamily: 'monospace',
                    fontSize: '14px',
                    color: '#fff',
                }}>
                    {shutdownMessages.map((msg, index) => (
                        <div
                            key={index}
                            style={{
                                marginBottom: '4px',
                                opacity: 0,
                                animation: 'messageAppear 0.3s ease-out forwards',
                                animationDelay: `${index * 0.15}s`,
                            }}
                        >
                            {msg}
                        </div>
                    ))}

                    <style>{`
                        @keyframes messageAppear {
                            from {
                                opacity: 0;
                                transform: translateY(10px);
                            }
                            to {
                                opacity: 1;
                                transform: translateY(0);
                            }
                        }
                    `}</style>
                </div>
            )}

            {/* Suspended State Overlay */}
            {isSuspended && (
                <div style={{
                    position: 'fixed',
                    inset: 0,
                    zIndex: 9999,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    background: isDarkMode ? '#000' : '#f5f5f5',
                    boxShadow: 'inset 0 0 150px 50px rgba(0, 149, 255, 0.4)',
                    fontFamily: 'monospace',
                }}>
                    {!isResuming ? (
                        <>
                            <div style={{
                                fontSize: '24px',
                                fontWeight: 'bold',
                                color: isDarkMode ? '#0ff' : '#000',
                                marginBottom: '16px',
                                letterSpacing: '0.2em',
                            }}>
                                [ SYSTEM SUSPENDED ]
                            </div>
                            <div style={{
                                fontSize: '14px',
                                color: isDarkMode ? '#888' : '#666',
                                marginBottom: '40px',
                            }}>
                                Awaiting user reactivation...
                            </div>
                            <div
                                onClick={handleResume}
                                style={{
                                    fontSize: '80px',
                                    cursor: 'pointer',
                                    color: isDarkMode ? '#0ff' : '#0066cc',
                                    animation: 'pulsate 2s ease-in-out infinite',
                                    filter: 'drop-shadow(0 0 20px rgba(0, 255, 255, 0.8))',
                                }}
                            >
                                ⏻
                            </div>
                        </>
                    ) : (
                        <div style={{
                            width: '500px',
                            padding: '40px',
                        }}>
                            {resumeMessages.map((msg, index) => (
                                <div
                                    key={index}
                                    style={{
                                        fontSize: '13px',
                                        color: isDarkMode ? '#0f0' : '#000',
                                        marginBottom: '8px',
                                        opacity: 0,
                                        animation: 'messageAppear 0.3s ease-out forwards',
                                        animationDelay: `${index * 0.3}s`,
                                    }}
                                >
                                    {msg}
                                </div>
                            ))}

                            <div style={{ marginTop: '30px' }}>
                                <div style={{
                                    fontSize: '12px',
                                    color: isDarkMode ? '#888' : '#666',
                                    marginBottom: '10px',
                                    letterSpacing: '0.1em',
                                }}>
                                    GETTING SYSTEM READY...
                                </div>
                                <div style={{
                                    width: '100%',
                                    height: '8px',
                                    background: isDarkMode ? '#222' : '#ddd',
                                    borderRadius: '4px',
                                    overflow: 'hidden',
                                }}>
                                    <div style={{
                                        width: `${resumeProgress}%`,
                                        height: '100%',
                                        background: 'linear-gradient(90deg, #0ff, #0ff)',
                                        transition: 'width 0.1s linear',
                                        boxShadow: '0 0 10px #0ff',
                                    }} />
                                </div>
                            </div>
                        </div>
                    )}

                    <style>{`
                        @keyframes pulsate {
                            0%, 100% {
                                transform: scale(1);
                                filter: drop-shadow(0 0 20px rgba(0, 255, 255, 0.8));
                            }
                            50% {
                                transform: scale(1.1);
                                filter: drop-shadow(0 0 30px rgba(0, 255, 255, 1));
                            }
                        }

                        @keyframes messageAppear {
                            from {
                                opacity: 0;
                                transform: translateY(10px);
                            }
                            to {
                                opacity: 1;
                                transform: translateY(0);
                            }
                        }
                    `}</style>
                </div>
            )}
        </div>
    );
};

export default Terminal;
