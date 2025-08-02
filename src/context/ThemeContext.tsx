import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { theme1, theme2, theme3 } from '../themes';

type ThemeType = typeof theme1;
type ThemeOption = 'theme1' | 'theme2' | 'theme3';

interface ThemeContextType {
  currentTheme: ThemeType;
  themeOption: ThemeOption;
  setTheme: (theme: ThemeOption) => void;
}

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeContext = createContext<ThemeContextType>({
  currentTheme: theme1,
  themeOption: 'theme1',
  setTheme: () => {},
});

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [themeOption, setThemeOption] = useState<ThemeOption>(() => {
    // Get theme from localStorage or use default
    const savedTheme = localStorage.getItem('theme') as ThemeOption;
    return savedTheme || 'theme1';
  });

  const [currentTheme, setCurrentTheme] = useState<ThemeType>(() => {
    switch (themeOption) {
      case 'theme1':
        return theme1;
      case 'theme2':
        return theme2;
      case 'theme3':
        return theme3;
      default:
        return theme1;
    }
  });

  useEffect(() => {
    // Update theme when themeOption changes
    switch (themeOption) {
      case 'theme1':
        setCurrentTheme(theme1);
        break;
      case 'theme2':
        setCurrentTheme(theme2);
        break;
      case 'theme3':
        setCurrentTheme(theme3);
        break;
      default:
        setCurrentTheme(theme1);
    }
    // Save to localStorage
    localStorage.setItem('theme', themeOption);
  }, [themeOption]);

  const setTheme = (theme: ThemeOption) => {
    setThemeOption(theme);
  };

  return (
    <ThemeContext.Provider value={{ currentTheme, themeOption, setTheme }}>
      <StyledThemeProvider theme={currentTheme}>{children}</StyledThemeProvider>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => React.useContext(ThemeContext);