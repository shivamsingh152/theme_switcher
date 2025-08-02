import React from 'react';
import styled from 'styled-components';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const HeaderContainer = styled.header`
  background-color: ${({ theme }) => theme.colors.header};
  padding: ${({ theme }) => theme.spacing.medium} 0;
  box-shadow: ${({ theme }) => theme.boxShadow};
  position: sticky;
  top: 0;
  z-index: 100;
  transition: all 0.3s ease;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border || 'transparent'};
`

const HeaderContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing.medium};
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: ${({ theme }) => theme.spacing.small};
  }
`

const Logo = styled.div`
  font-size: 1.8rem;
  font-weight: bold;
  color: ${({ theme }) => theme.colors.headerText};
  font-family: ${({ theme }) => theme.fonts.heading};
  letter-spacing: 0.5px;
  position: relative;
  padding: 0 ${({ theme }) => theme.spacing.small};
  
  &:after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 40px;
    height: 3px;
    background-color: ${({ theme }) => theme.colors.accent || theme.colors.primary};
    transition: width 0.3s ease;
  }
  
  &:hover:after {
    width: 100%;
  }
`

const Nav = styled.nav`
  display: flex;
  gap: ${({ theme }) => theme.spacing.medium};
  align-items: center;
  
  @media (max-width: 768px) {
    margin-top: ${({ theme }) => theme.spacing.small};
    flex-wrap: wrap;
    justify-content: center;
  }
`;

const NavLink = styled(Link)<{ $active?: boolean }>`
  color: ${({ theme, $active }) => $active ? theme.colors.primary : theme.colors.headerText};
  text-decoration: none;
  font-weight: ${({ $active }) => $active ? '600' : '500'};
  padding: 6px 12px;
  border-radius: ${({ theme }) => theme.borderRadius};
  transition: all 0.3s ease;
  position: relative;
  
  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    width: ${({ $active }) => $active ? '80%' : '0'};
    height: 2px;
    background-color: ${({ theme }) => theme.colors.accent || theme.colors.primary};
    transition: all 0.3s ease;
    transform: translateX(-50%);
  }
  
  &:hover {
    color: ${({ theme }) => theme.colors.primary};
    background-color: ${({ theme }) => `${theme.colors.primary}10`};
    
    &:after {
      width: 80%;
    }
  }
  
  /* Improved visibility for theme3 */
  ${({ theme }) => theme.id === 'theme3' && `
    color: ${theme.colors.headerText};
    font-weight: 600;
    text-shadow: 0 1px 2px rgba(0,0,0,0.2);
    
    &:hover {
      color: white;
      background-color: rgba(255,255,255,0.2);
    }
  `}
`

const ThemeSelect = styled.select`
  padding: 8px 12px;
  border-radius: ${({ theme }) => theme.borderRadius};
  border: 1px solid ${({ theme }) => theme.colors.border || 'rgba(0,0,0,0.1)'};
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;
  font-family: ${({ theme }) => theme.fonts.main};
  font-size: 0.9rem;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  outline: none;
  
  &:hover, &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
  
  option {
    background-color: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
  }
  
  /* Improved visibility for theme3 */
  ${({ theme }) => theme.id === 'theme3' && `
    background-color: rgba(255, 255, 255, 0.2);
    border: 2px solid ${theme.colors.accent};
    font-weight: 600;
    color: ${theme.colors.headerText};
    text-shadow: 0 1px 2px rgba(0,0,0,0.2);
    
    &:hover, &:focus {
      background-color: rgba(255, 255, 255, 0.3);
      border-color: ${theme.colors.primary};
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    }
    
    option {
      background-color: ${theme.colors.primary};
      color: white;
      font-weight: 500;
      padding: 8px;
    }
  `}
`;

const Header: React.FC = () => {
  const { themeOption, setTheme } = useTheme();
  const location = useLocation();
  
  const handleThemeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setTheme(e.target.value as 'theme1' | 'theme2' | 'theme3');
  };
  
  return (
    <HeaderContainer>
      <HeaderContent>
        <Logo>Theme Switcher</Logo>
        <Nav>
          <NavLink to="/" $active={location.pathname === '/'}>
            Home
          </NavLink>
          <NavLink to="/about" $active={location.pathname === '/about'}>
            About
          </NavLink>
          <NavLink to="/contact" $active={location.pathname === '/contact'}>
            Contact
          </NavLink>
          <ThemeSelect value={themeOption} onChange={handleThemeChange}>
            <option value="theme1">Minimalist Light</option>
            <option value="theme2">Dark Mode</option>
            <option value="theme3">Colorful Grid</option>
          </ThemeSelect>
        </Nav>
      </HeaderContent>
    </HeaderContainer>
  );
};

export default Header;