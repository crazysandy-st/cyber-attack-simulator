import React, { createContext, useContext, useState, useEffect } from 'react';
import { ThemeMode } from '../types';

interface ThemeContextType {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  reducedMotion: boolean;
  setReducedMotion: (val: boolean) => void;
  matrixMode: boolean;
  setMatrixMode: (val: boolean) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    return (localStorage.getItem('cyber_theme') as ThemeMode) || 'cyber-blue';
  });

  const [reducedMotion, setReducedMotionState] = useState<boolean>(() => {
    return localStorage.getItem('cyber_reduced_motion') === 'true';
  });

  const [matrixMode, setMatrixModeState] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem('cyber_theme', theme);
    const root = document.documentElement;
    root.classList.remove('theme-cyber-blue', 'theme-matrix', 'theme-red');
    if (theme === 'matrix-green' || matrixMode) {
      root.classList.add('theme-matrix');
    } else if (theme === 'red-team') {
      root.classList.add('theme-red');
    } else {
      root.classList.add('theme-cyber-blue');
    }
  }, [theme, matrixMode]);

  useEffect(() => {
    localStorage.setItem('cyber_reduced_motion', String(reducedMotion));
  }, [reducedMotion]);

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
    if (newTheme !== 'matrix-green') {
      setMatrixModeState(false);
    }
  };

  const setReducedMotion = (val: boolean) => {
    setReducedMotionState(val);
  };

  const setMatrixMode = (val: boolean) => {
    setMatrixModeState(val);
    if (val) {
      setThemeState('matrix-green');
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, reducedMotion, setReducedMotion, matrixMode, setMatrixMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
};
