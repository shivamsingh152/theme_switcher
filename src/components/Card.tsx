import React from 'react';
import styled from 'styled-components';

interface CardProps {
  title: string;
  image?: string;
  children: React.ReactNode;
  onClick?: () => void;
}

// Forward reference for CardContainer
const CardContainerRef = styled.div``;

const CardImage = styled.div<{ imageurl?: string }>`
  height: 220px;
  background-image: ${props => props.imageurl ? `url(${props.imageurl})` : 'none'};
  background-size: contain;
  background-position: center;
  background-repeat: no-repeat;
  background-color: ${props => props.imageurl ? 'transparent' : props.theme.colors.background};
  border-radius: ${({ theme }) => theme.borderRadius} ${({ theme }) => theme.borderRadius} 0 0;
  margin: -${({ theme }) => theme.spacing.medium};
  margin-bottom: ${({ theme }) => theme.spacing.medium};
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(to bottom, transparent 70%, ${({ theme }) => theme.colors.card} 100%);
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  ${CardContainerRef}:hover & {
    transform: scale(1.05);
    
    &::before {
      opacity: 1;
    }
  }
`;

const CardContainer = styled(CardContainerRef)`
  background-color: ${({ theme }) => theme.colors.card};
  border-radius: ${({ theme }) => theme.borderRadius};
  box-shadow: ${({ theme }) => theme.boxShadow};
  padding: ${({ theme }) => theme.spacing.medium};
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  height: 100%;
  display: flex;
  flex-direction: column;
  cursor: ${props => props.onClick ? 'pointer' : 'default'};
  position: relative;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border || 'transparent'};
  
  &:hover {
    transform: ${props => props.onClick ? 'translateY(-8px)' : 'translateY(-4px)'};
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
    border-color: ${({ theme }) => theme.colors.accent || theme.colors.primary};
  }
  
  &:after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: ${({ theme }) => theme.colors.accent || theme.colors.primary};
    transform: scaleX(0);
    transform-origin: 0 0;
    transition: transform 0.3s ease;
  }
  
  &:hover:after {
    transform: scaleX(1);
  }
`

const CardTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  margin-bottom: ${({ theme }) => theme.spacing.small};
  color: ${({ theme }) => theme.colors.text};
  font-size: 1.2rem;
  font-weight: 600;
  line-height: 1.3;
  position: relative;
  padding-bottom: 8px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  
  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 40px;
    height: 2px;
    background-color: ${({ theme }) => theme.colors.accent || theme.colors.primary};
    transition: width 0.3s ease;
  }
  
  ${CardContainer}:hover &:after {
    width: 60px;
  }
`

const CardContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.small};
  
  p {
    margin-bottom: ${({ theme }) => theme.spacing.small};
    font-size: 0.95rem;
    line-height: 1.5;
    color: ${({ theme }) => theme.colors.textSecondary || theme.colors.text};
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
  }
`

const Card: React.FC<CardProps> = ({ title, image, children, onClick }) => {
  return (
    <CardContainer onClick={onClick}>
      {image && <CardImage imageurl={image} />}
      <CardTitle>{title}</CardTitle>
      <CardContent>{children}</CardContent>
    </CardContainer>
  );
};

export default Card;