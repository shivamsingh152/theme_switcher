import React from 'react';
import styled from 'styled-components';
import { useTheme } from '../context/ThemeContext';
import Header from './Header';
import { Link } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const LayoutContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const MainContent = styled.main`
  flex: 1;
  margin-top: 0; /* Adjusted since header is now sticky */
  padding: ${({ theme }) => theme.spacing.large};
  max-width: ${({ theme }) => theme.layout.contentWidth};
  margin-left: auto;
  margin-right: auto;
  width: 100%;
  transition: all 0.3s ease;
  
  /* Apply different styles based on layout type */
  ${({ theme }) => {
    switch (theme.layout.type) {
      case 'sidebar':
        return `
          margin-left: ${theme.layout.sidebarWidth};
          margin-right: auto;
          
          /* Center content for theme2 */
          ${theme.id === 'theme2' ? `
            display: flex;
            flex-direction: column;
            align-items: center;
            padding-left: calc(${theme.spacing.large} + 50px);
            padding-right: ${theme.spacing.large};
          ` : ''}
          
          @media (max-width: 768px) {
            margin-left: auto;
            margin-top: 0;
            padding-left: ${theme.spacing.large};
          }
        `;
      case 'grid':
        return `
          padding: ${theme.spacing.medium};
          max-width: 1400px;
        `;
      default:
        return '';
    }
  }}
`

const Sidebar = styled.aside`
  position: fixed;
  left: 0;
  top: ${({ theme }) => theme.id === 'theme2' ? '80px' : '60px'}; /* Increased top margin for theme2 */
  width: ${({ theme }) => theme.layout.sidebarWidth || '250px'};
  height: ${({ theme }) => theme.id === 'theme2' ? 'calc(100vh - 80px)' : 'calc(100vh - 60px)'}; /* Adjusted height to account for header */
  background-color: ${({ theme }) => theme.colors.card};
  padding: ${({ theme }) => theme.spacing.medium};
  display: ${({ theme }) => theme.layout.type === 'sidebar' ? 'block' : 'none'};
  overflow-y: auto;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
  border-right: 1px solid ${({ theme }) => theme.colors.border || 'rgba(0,0,0,0.1)'};
  transition: all 0.3s ease;
  z-index: 90;
  
  @media (max-width: 768px) {
    position: static;
    width: 100%;
    height: auto;
    margin-top: 0;
    padding-top: ${({ theme }) => theme.spacing.medium};
    border-right: none;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border || 'rgba(0,0,0,0.1)'};
  }
`

const SidebarNav = styled.nav`
  margin-bottom: ${({ theme }) => theme.spacing.large};
  
  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }
  
  li {
    margin-bottom: ${({ theme }) => theme.spacing.small};
  }
  
  a {
    display: block;
    padding: ${({ theme }) => theme.spacing.small} ${({ theme }) => theme.spacing.medium};
    color: ${({ theme }) => theme.colors.text};
    text-decoration: none;
    border-radius: ${({ theme }) => theme.borderRadius};
    transition: all 0.3s ease;
    font-weight: 500;
    position: relative;
    overflow: hidden;
    
    &:before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      height: 100%;
      width: 3px;
      background-color: ${({ theme }) => theme.colors.accent || theme.colors.primary};
      transform: scaleY(0);
      transition: transform 0.3s ease;
    }
    
    &:hover {
      background-color: ${({ theme }) => `${theme.colors.primary}15`};
      color: ${({ theme }) => theme.colors.primary};
      padding-left: calc(${({ theme }) => theme.spacing.medium} + 5px);
      
      &:before {
        transform: scaleY(1);
      }
    }
  }
`

const SidebarTitle = styled.h3`
  margin-bottom: ${({ theme }) => theme.spacing.medium};
  font-family: ${({ theme }) => theme.fonts.heading};
  color: ${({ theme }) => theme.colors.text};
  font-size: 1.2rem;
  font-weight: 600;
  padding-bottom: 8px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border || 'rgba(0,0,0,0.1)'};
`

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { currentTheme, themeOption } = useTheme();
  
  return (
    <LayoutContainer className="app-container">
      <Header />
      
      {currentTheme.layout.type === 'sidebar' && (
        <Sidebar>
          <SidebarTitle>Menu</SidebarTitle>
          <SidebarNav>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </SidebarNav>
          
          <SidebarTitle>Categories</SidebarTitle>
          <SidebarNav>
            <ul>
              <li><Link to="/" onClick={(e) => { e.preventDefault(); console.log('Electronics category clicked'); }}>Electronics</Link></li>
              <li><Link to="/" onClick={(e) => { e.preventDefault(); console.log('Jewelry category clicked'); }}>Jewelry</Link></li>
              <li><Link to="/" onClick={(e) => { e.preventDefault(); console.log('Men\'s Clothing category clicked'); }}>Men's Clothing</Link></li>
              <li><Link to="/" onClick={(e) => { e.preventDefault(); console.log('Women\'s Clothing category clicked'); }}>Women's Clothing</Link></li>
            </ul>
          </SidebarNav>
        </Sidebar>
      )}
      
      <MainContent className="main-content" key={themeOption}>
        {children}
      </MainContent>
    </LayoutContainer>
  );
};

export default Layout;