import { createGlobalStyle } from 'styled-components';

// Define common types for all themes
export interface ThemeType {
  id?: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    backgroundAlt?: string;
    text: string;
    textSecondary?: string;
    accent: string;
    card: string;
    button: string;
    buttonText: string;
    header: string;
    headerText: string;
    border?: string;
  };
  fonts: {
    main: string;
    heading: string;
    code: string;
  };
  spacing: {
    small: string;
    medium: string;
    large: string;
  };
  layout: {
    type: 'standard' | 'sidebar' | 'grid';
    contentWidth: string;
    sidebarWidth?: string;
    gridColumns?: number;
  };
  borderRadius: string;
  boxShadow: string;
  transition: string;
}

// Theme 1: Minimalist Light Theme
export const theme1: ThemeType = {
  id: 'theme1',
  colors: {
    primary: '#4A90E2',
    secondary: '#50C878',
    background: '#FFFFFF',
    backgroundAlt: '#F8F9FA',
    text: '#333333',
    textSecondary: '#666666',
    accent: '#FF6B6B',
    card: '#FFFFFF',
    button: '#4A90E2',
    buttonText: '#FFFFFF',
    header: '#FFFFFF',
    headerText: '#333333',
    border: '#E0E0E0',
  },
  fonts: {
    main: '"Merriweather", serif',
    heading: '"Merriweather", serif',
    code: '"Fira Code", "Consolas", monospace',
  },
  spacing: {
    small: '8px',
    medium: '16px',
    large: '32px',
  },
  layout: {
    type: 'standard',
    contentWidth: '1200px',
  },
  borderRadius: '4px',
  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  transition: 'all 0.3s ease',
};

// Theme 2: Dark Mode with Sidebar
export const theme2: ThemeType = {
  id: 'theme2',
  colors: {
    primary: '#BB86FC',
    secondary: '#03DAC6',
    background: '#121212',
    backgroundAlt: '#1E1E1E',
    text: '#E0E0E0',
    textSecondary: '#A0A0A0',
    accent: '#CF6679',
    card: '#1E1E1E',
    button: '#BB86FC',
    buttonText: '#121212',
    header: '#1E1E1E',
    headerText: '#E0E0E0',
    border: '#333333',
  },
  fonts: {
    main: '"Roboto", "Helvetica", "Arial", sans-serif',
    heading: '"Roboto", "Helvetica", "Arial", sans-serif',
    code: '"Fira Code", "Consolas", monospace',
  },
  spacing: {
    small: '8px',
    medium: '16px',
    large: '32px',
  },
  layout: {
    type: 'sidebar',
    contentWidth: '900px',
    sidebarWidth: '250px',
  },
  borderRadius: '4px',
  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
  transition: 'all 0.3s ease',
};

// Theme 3: Colorful with Grid Layout
export const theme3: ThemeType = {
  id: 'theme3',
  colors: {
    primary: '#6200EE',
    secondary: '#03DAC5',
    background: '#F5F5F5',
    backgroundAlt: '#EEEEEE',
    text: '#333333',
    textSecondary: '#666666',
    accent: '#FF9800',
    card: '#FFFFFF',
    button: '#6200EE',
    buttonText: '#FFFFFF',
    header: '#6200EE',
    headerText: '#FFFFFF',
    border: '#E0E0E0',
  },
  fonts: {
    main: '"Pacifico", cursive',
    heading: '"Pacifico", cursive',
    code: '"Fira Code", "Consolas", monospace',
  },
  spacing: {
    small: '10px',
    medium: '20px',
    large: '40px',
  },
  layout: {
    type: 'grid',
    contentWidth: '1400px',
    gridColumns: 3,
  },
  borderRadius: '8px',
  boxShadow: '0 8px 16px rgba(0, 0, 0, 0.1)',
  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
};

// Global styles that will change based on the current theme
export const GlobalStyles = createGlobalStyle`
  
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  
  body {
    /* Base styles that will be overridden by theme-specific styles */
    background-color: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
    font-family: ${({ theme }) => theme.fonts.main};
    transition: all 0.4s ease;
    line-height: 1.6;
    font-size: 16px;
    letter-spacing: 0.3px;
  }
  
  h1, h2, h3, h4, h5, h6 {
    font-family: ${({ theme }) => theme.fonts.heading};
    margin-bottom: ${({ theme }) => theme.spacing.medium};
    color: ${({ theme }) => theme.colors.text};
    font-weight: 600;
    line-height: 1.3;
  }
  
  h1 {
    font-size: 2.5rem;
    margin-bottom: ${({ theme }) => theme.spacing.large};
  }
  
  h2 {
    font-size: 2rem;
  }
  
  h3 {
    font-size: 1.5rem;
  }
  
  p {
    line-height: 1.7;
    margin-bottom: ${({ theme }) => theme.spacing.medium};
    color: ${({ theme }) => theme.colors.text};
  }
  
  a {
    color: ${({ theme }) => theme.colors.primary};
    text-decoration: none;
    transition: all 0.3s ease;
    font-weight: 500;
    
    &:hover {
      color: ${({ theme }) => theme.colors.accent};
      text-decoration: underline;
    }
  }
  
  button {
    background-color: ${({ theme }) => theme.colors.button};
    color: ${({ theme }) => theme.colors.buttonText};
    border: none;
    border-radius: ${({ theme }) => theme.borderRadius};
    padding: ${({ theme }) => theme.spacing.small} ${({ theme }) => theme.spacing.medium};
    cursor: pointer;
    font-family: ${({ theme }) => theme.fonts.main};
    font-weight: 500;
    transition: all 0.3s ease;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    
    &:hover {
      opacity: 0.9;
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
    }
    
    &:active {
      transform: translateY(0);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
    }
  }
  
  /* Basic layout styles */
  .app-container {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }
  
  .main-content {
    display: flex;
    flex-direction: column;
    max-width: 1200px;
    margin: 0 auto;
    padding: ${({ theme }) => theme.spacing.large};
    width: 100%;
    animation: fadeIn 0.6s ease-in-out;
    min-height: calc(100vh - 80px); /* Adjust based on header height */
  }
  
  /* Card grid for all layouts */
  .card-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: ${({ theme }) => theme.spacing.medium};
    width: 100%;
    margin-top: ${({ theme }) => theme.spacing.medium};
  }
  
  @media (max-width: 768px) {
    .card-grid {
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: ${({ theme }) => theme.spacing.small};
    }
  }
  
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  /* Add smooth scrolling */
  html {
    scroll-behavior: smooth;
  }
  
  /* Improve selection styling */
  ::selection {
    background-color: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.background};
  }
`;