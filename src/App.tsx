import React from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import CustomCursor from './components/Cursor/CustomCursor';
import Terminal from './components/Terminal/Terminal'; // Will create next
import GUI from './components/GUI/GUI'; // Will create next

const Content: React.FC = () => {
  const { mode } = useTheme();

  return (
    <>
      <CustomCursor />
      {mode === 'terminal' ? <Terminal /> : <GUI />}
    </>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <Content />
    </ThemeProvider>
  );
};

export default App;
