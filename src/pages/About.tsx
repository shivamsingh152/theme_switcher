import React from 'react';
import styled from 'styled-components';

const AboutContainer = styled.div`
  padding-top: ${({ theme }) => theme.spacing.large};
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: ${({ theme }) => theme.id === 'theme2' ? 'center' : 'flex-start'};
  
  /* Ensure text alignment is appropriate for theme2 */
  text-align: ${({ theme }) => theme.id === 'theme2' ? 'center' : 'left'};
`;

const Title = styled.h1`
  font-family: ${({ theme }) => theme.fonts.heading};
  margin-bottom: ${({ theme }) => theme.spacing.large};
  color: ${({ theme }) => theme.colors.text};
  width: 100%;
  text-align: ${({ theme }) => theme.id === 'theme2' ? 'center' : 'left'};
`;

const Section = styled.section`
  margin-bottom: ${({ theme }) => theme.spacing.large};
  width: 100%;
  max-width: 800px;
  display: flex;
  flex-direction: column;
  align-items: ${({ theme }) => theme.id === 'theme2' ? 'center' : 'flex-start'};
`;

const SectionTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.heading};
  margin-bottom: ${({ theme }) => theme.spacing.medium};
  color: ${({ theme }) => theme.colors.text};
  width: 100%;
  text-align: ${({ theme }) => theme.id === 'theme2' ? 'center' : 'left'};
`;

const Paragraph = styled.p`
  margin-bottom: ${({ theme }) => theme.spacing.medium};
  line-height: 1.6;
  text-align: ${({ theme }) => theme.id === 'theme2' ? 'center' : 'left'};
  width: 100%;
`;

const FeatureList = styled.ul`
  margin-bottom: ${({ theme }) => theme.spacing.medium};
  margin-left: ${({ theme }) => theme.id === 'theme2' ? '0' : theme.spacing.large};
  padding-left: ${({ theme }) => theme.id === 'theme2' ? '0' : 'inherit'};
  list-style-position: ${({ theme }) => theme.id === 'theme2' ? 'inside' : 'outside'};
  width: 100%;
  
  li {
    margin-bottom: ${({ theme }) => theme.spacing.small};
    text-align: ${({ theme }) => theme.id === 'theme2' ? 'center' : 'left'};
  }
`;

const ThemeCard = styled.div`
  background-color: ${({ theme }) => theme.colors.card};
  border-radius: ${({ theme }) => theme.borderRadius};
  box-shadow: ${({ theme }) => theme.boxShadow};
  padding: ${({ theme }) => theme.spacing.medium};
  margin-bottom: ${({ theme }) => theme.spacing.medium};
  width: 100%;
  text-align: ${({ theme }) => theme.id === 'theme2' ? 'center' : 'left'};
`;

const ThemeTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  margin-bottom: ${({ theme }) => theme.spacing.small};
  color: ${({ theme }) => theme.colors.primary};
`;

const ThemeDescription = styled.p`
  margin-bottom: ${({ theme }) => theme.spacing.small};
`;

const About: React.FC = () => {
  return (
    <AboutContainer>
      <Title>About This Project</Title>
      
      <Section>
        <Paragraph>
          This is a React-based web application that demonstrates the power of theme switching. 
          The application allows users to select from three distinct themes, each with its own unique 
          colors, layout, typography, and overall feel.
        </Paragraph>
      </Section>
      
      <Section>
        <SectionTitle>Key Features</SectionTitle>
        <FeatureList>
          <li>Theme switching with persistent storage (localStorage)</li>
          <li>Responsive design that works on all device sizes</li>
          <li>Integration with Fake Store API for product data</li>
          <li>React Router for multi-page navigation</li>
          <li>TypeScript for type safety</li>
          <li>Styled Components for theme-based styling</li>
          <li>Context API for state management</li>
        </FeatureList>
      </Section>
      
      <Section>
        <SectionTitle>Available Themes</SectionTitle>
        
        <ThemeCard>
          <ThemeTitle>Theme 1: Minimalist</ThemeTitle>
          <ThemeDescription>
            A clean, light theme with a simple sans-serif font and standard layout. 
            This theme focuses on readability and simplicity with a light background and 
            subtle shadows.
          </ThemeDescription>
        </ThemeCard>
        
        <ThemeCard>
          <ThemeTitle>Theme 2: Dark Mode with Sidebar</ThemeTitle>
          <ThemeDescription>
            A dark theme with a sidebar layout and serif fonts. This theme provides 
            a sophisticated look with rich colors and a more structured layout.
          </ThemeDescription>
        </ThemeCard>
        
        <ThemeCard>
          <ThemeTitle>Theme 3: Colorful Grid</ThemeTitle>
          <ThemeDescription>
            A playful theme with vibrant colors, a card-based grid layout, and the 
            decorative Pacifico font. This theme showcases a completely different 
            visual style and layout structure.
          </ThemeDescription>
        </ThemeCard>
      </Section>
      
      <Section>
        <SectionTitle>Technical Implementation</SectionTitle>
        <Paragraph>
          The theme switching functionality is implemented using React's Context API, 
          which provides a way to share the current theme state across all components. 
          Styled Components is used for styling, allowing components to adapt their 
          appearance based on the current theme.
        </Paragraph>
        <Paragraph>
          The application also demonstrates the use of localStorage to persist the user's 
          theme preference across page reloads, ensuring a consistent experience.
        </Paragraph>
      </Section>
    </AboutContainer>
  );
};

export default About;