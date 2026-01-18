export interface CommandDef {
    command: string;
    description: string;
    category: 'Profile' | 'System' | 'Utility' | 'Encoding' | 'Interactive' | 'Security';
}

export const COMMANDS: CommandDef[] = [
    { command: 'about', description: 'Display details about background, education, and skills', category: 'Profile' },
    { command: 'contact', description: 'List social links and contact information', category: 'Profile' },
    { command: 'experience', description: 'Show work history and roles', category: 'Profile' },
    { command: 'projects', description: 'View my featured projects on GitHub', category: 'Profile' },
    { command: 'github', description: 'Open my GitHub profile in a new tab', category: 'Profile' },
    { command: 'skills', description: 'List my technical skills and stack', category: 'Profile' },
    { command: 'social', description: 'Show links to my social media profiles', category: 'Profile' },
    { command: 'email', description: 'Send me an email', category: 'Profile' },

    { command: 'help', description: 'Show available commands with descriptions', category: 'System' },
    { command: '?', description: 'Alias for help', category: 'System' },
    { command: 'clear', description: 'Clear the terminal history', category: 'System' },
    { command: 'reset', description: 'Reset terminal to initial state', category: 'System' },
    { command: 'gui', description: 'Switch to the graphical user interface', category: 'System' },
    { command: 'history', description: 'View previously entered commands', category: 'System' },
    { command: 'theme', description: 'Toggle between dark and light mode', category: 'System' },

    { command: 'whoami', description: 'Show information about the current user (you)', category: 'Utility' },
    { command: 'time', description: 'Display the current time', category: 'Utility' },
    { command: 'date', description: 'Display the current date', category: 'Utility' },
    { command: 'weather', description: 'Show current weather for your location', category: 'Utility' },
    { command: 'timer', description: 'Start a countdown timer (e.g., timer 60)', category: 'Utility' },
    { command: 'stopwatch', description: 'Start a stopwatch', category: 'Utility' },
    { command: 'pomodoro', description: 'Start a pomodoro timer (default 25m)', category: 'Utility' },

    { command: 'echo', description: 'Print text to the terminal (e.g., echo hello)', category: 'Utility' },
    { command: 'uptime', description: 'Show how long the terminal session has been running', category: 'Utility' },
    { command: 'sysinfo', description: 'Show detailed system information', category: 'Utility' },
    { command: 'google', description: 'Search Google for a query (e.g., google react)', category: 'Utility' },
    { command: 'ip', description: 'Show your public IP address', category: 'Utility' },
    { command: 'password', description: 'Generate a secure random password', category: 'Utility' },
    { command: 'math', description: 'Evaluate a math expression (e.g., math 2+2)', category: 'Utility' },
    { command: 'ascii', description: 'Convert text to ASCII art (e.g., ascii hello)', category: 'Utility' },

    { command: 'base64', description: 'Encode or decode Base64 (e.g., base64 encode text)', category: 'Encoding' },
    { command: 'hash', description: 'Generate SHA hashes (e.g., hash sha256 text)', category: 'Encoding' },
    { command: 'encode', description: 'Encode text (url, html, hex, binary, rot13, unicode, morse)', category: 'Encoding' },
    { command: 'decode', description: 'Decode text (url, html, hex, binary, rot13, unicode, morse)', category: 'Encoding' },


    { command: 'dice', description: 'Roll a six-sided die', category: 'Interactive' },
    { command: 'rps', description: 'Play Rock Paper Scissors', category: 'Interactive' },
    { command: 'joke', description: 'Get a random funny joke', category: 'Interactive' },
    { command: 'fact', description: 'Get a random interesting fact', category: 'Interactive' },
    { command: 'quote', description: 'Get a random famous quote', category: 'Interactive' },

    { command: 'hibp', description: 'Check "Have I Been Pwned" for an email', category: 'Security' },
    { command: 'vt', description: 'Scan a URL with VirusTotal', category: 'Security' },
    { command: 'whois', description: 'Perform a WHOIS lookup on a domain', category: 'Security' },
];
