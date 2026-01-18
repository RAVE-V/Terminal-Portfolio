import React, { createContext, useContext, useState, type ReactNode } from 'react';

type Mode = 'terminal' | 'gui';

interface ThemeContextType {
    mode: Mode;
    setMode: (mode: Mode) => void;
    toggleMode: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [mode, setMode] = useState<Mode>('terminal');

    const toggleMode = () => {
        setMode((prev) => (prev === 'terminal' ? 'gui' : 'terminal'));
    };

    return (
        <ThemeContext.Provider value={{ mode, setMode, toggleMode }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};
