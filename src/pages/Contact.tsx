import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';

const ContactContainer = styled.div`
  padding: ${({ theme }) => theme.spacing.large};
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: calc(100vh - 80px);
  animation: ${keyframes`
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  `} 0.5s ease-in-out;
  
  /* @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  } */
`;

const Title = styled.h1`
  font-family: ${({ theme }) => theme.fonts.heading};
  margin-bottom: ${({ theme }) => theme.spacing.large};
  color: ${({ theme }) => theme.colors.text};
  text-align: center;
  position: relative;
  padding-bottom: ${({ theme }) => theme.spacing.medium};
  
  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 100px;
    height: 3px;
    background-color: ${({ theme }) => theme.colors.primary};
    border-radius: ${({ theme }) => theme.borderRadius};
  }
`;

const ContactForm = styled.form`
  background-color: ${({ theme }) => theme.colors.card};
  border-radius: ${({ theme }) => theme.borderRadius};
  box-shadow: ${({ theme }) => theme.boxShadow};
  padding: ${({ theme }) => theme.spacing.large};
  max-width: 600px;
  width: 100%;
  margin-bottom: ${({ theme }) => theme.spacing.large};
  border: 1px solid ${({ theme }) => theme.colors.border || 'transparent'};
  transition: ${({ theme }) => theme.transition};
  
  &:hover {
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
    transform: translateY(-5px);
  }
`;

const FormGroup = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.medium};
  transition: ${({ theme }) => theme.transition};
`;

const Label = styled.label`
  display: block;
  margin-bottom: ${({ theme }) => theme.spacing.small};
  font-weight: bold;
  color: ${({ theme }) => theme.colors.text};
  transition: ${({ theme }) => theme.transition};
  font-size: 1rem;
`;

const Input = styled.input`
  width: 100%;
  padding: ${({ theme }) => theme.spacing.medium};
  border: 1px solid ${({ theme }) => theme.colors.border || theme.colors.primary + '40'};
  border-radius: ${({ theme }) => theme.borderRadius};
  font-family: ${({ theme }) => theme.fonts.main};
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  transition: ${({ theme }) => theme.transition};
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.primary + '40'};
  }
  
  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: ${({ theme }) => theme.spacing.medium};
  border: 1px solid ${({ theme }) => theme.colors.border || theme.colors.primary + '40'};
  border-radius: ${({ theme }) => theme.borderRadius};
  font-family: ${({ theme }) => theme.fonts.main};
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  min-height: 150px;
  resize: vertical;
  transition: ${({ theme }) => theme.transition};
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.primary + '40'};
  }
  
  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const SubmitButton = styled.button`
  background-color: ${({ theme }) => theme.colors.button};
  color: ${({ theme }) => theme.colors.buttonText};
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius};
  padding: ${({ theme }) => theme.spacing.medium} ${({ theme }) => theme.spacing.large};
  font-family: ${({ theme }) => theme.fonts.main};
  cursor: pointer;
  transition: ${({ theme }) => theme.transition};
  font-size: 1rem;
  font-weight: bold;
  letter-spacing: 0.5px;
  width: 100%;
  margin-top: ${({ theme }) => theme.spacing.medium};
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  
  &:hover {
    opacity: 0.95;
    transform: translateY(-2px);
    box-shadow: 0 6px 8px rgba(0, 0, 0, 0.15);
  }
  
  &:active {
    transform: translateY(0);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
  
  &:disabled {
    background-color: #cccccc;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
  
  @media (min-width: 768px) {
    width: auto;
    min-width: 200px;
    float: right;
  }
`;

const SuccessMessage = styled.div`
  background-color: #d4edda;
  color: #155724;
  padding: ${({ theme }) => theme.spacing.medium};
  border-radius: ${({ theme }) => theme.borderRadius};
  margin-bottom: ${({ theme }) => theme.spacing.medium};
  width: 100%;
  max-width: 600px;
  text-align: center;
  box-shadow: ${({ theme }) => theme.boxShadow};
  border-left: 4px solid #155724;
  animation: ${keyframes`
    from {
      opacity: 0;
      transform: translateY(-20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  `} 0.5s ease-in-out;
  
  /* @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateY(-20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateY(-20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const ErrorMessage = styled.div`
  background-color: #f8d7da;
  color: #721c24;
  padding: ${({ theme }) => theme.spacing.medium};
  border-radius: ${({ theme }) => theme.borderRadius};
  margin-bottom: ${({ theme }) => theme.spacing.medium};
  width: 100%;
  text-align: center;
  box-shadow: ${({ theme }) => theme.boxShadow};
  border-left: 4px solid #721c24;
  font-size: 0.9rem;
  
  &:not(:first-child) {
    margin-top: ${({ theme }) => theme.spacing.small};
    text-align: left;
    border-left: 2px solid #721c24;
    font-size: 0.8rem;
    padding: ${({ theme }) => theme.spacing.small};
    box-shadow: none;
  }
`;

const ContactInfo = styled.div`
  margin-top: ${({ theme }) => theme.spacing.large};
  background-color: ${({ theme }) => theme.colors.card};
  border-radius: ${({ theme }) => theme.borderRadius};
  box-shadow: ${({ theme }) => theme.boxShadow};
  padding: ${({ theme }) => theme.spacing.large};
  max-width: 600px;
  width: 100%;
  border: 1px solid ${({ theme }) => theme.colors.border || 'transparent'};
  transition: ${({ theme }) => theme.transition};
  
  &:hover {
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
    transform: translateY(-5px);
  }
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.medium};
`;

const InfoItem = styled.div`
  display: flex;
  align-items: flex-start;
  padding: ${({ theme }) => theme.spacing.small} 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border || 'rgba(0,0,0,0.05)'};
  
  &:last-child {
    border-bottom: none;
  }
  
  @media (max-width: 600px) {
    flex-direction: column;
    gap: ${({ theme }) => theme.spacing.small};
  }
`;

const InfoLabel = styled.span`
  font-weight: bold;
  color: ${({ theme }) => theme.colors.primary};
  min-width: 100px;
  margin-right: ${({ theme }) => theme.spacing.medium};

  @media (max-width: 600px) {
    min-width: unset;
    margin-right: 0;
  }
`;

const InfoContent = styled.span`
  flex: 1;
  word-break: break-word;
  line-height: 1.5;
  
  @media (max-width: 600px) {
    padding-left: ${({ theme }) => theme.spacing.small};
  }
`;

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitSuccess, setSubmitSuccess] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    setSubmitError(null);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simulate successful submission
      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      setSubmitError('There was an error submitting your message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <ContactContainer>
      <Title>Contact Us</Title>
      
      {submitSuccess && (
        <SuccessMessage>
          Thank you for your message! We'll get back to you as soon as possible.
        </SuccessMessage>
      )}
      
      {submitError && (
        <ErrorMessage>{submitError}</ErrorMessage>
      )}
      
      <ContactForm onSubmit={handleSubmit}>
        <FormGroup>
          <Label htmlFor="name">Name</Label>
          <Input 
            type="text" 
            id="name" 
            name="name" 
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
          />
          {errors.name && <ErrorMessage>{errors.name}</ErrorMessage>}
        </FormGroup>
        
        <FormGroup>
          <Label htmlFor="email">Email</Label>
          <Input 
            type="email" 
            id="email" 
            name="email" 
            value={formData.email}
            onChange={handleChange}
            placeholder="your.email@example.com"
          />
          {errors.email && <ErrorMessage>{errors.email}</ErrorMessage>}
        </FormGroup>
        
        <FormGroup>
          <Label htmlFor="subject">Subject</Label>
          <Input 
            type="text" 
            id="subject" 
            name="subject" 
            value={formData.subject}
            onChange={handleChange}
            placeholder="What is this regarding?"
          />
          {errors.subject && <ErrorMessage>{errors.subject}</ErrorMessage>}
        </FormGroup>
        
        <FormGroup>
          <Label htmlFor="message">Message</Label>
          <TextArea 
            id="message" 
            name="message" 
            value={formData.message}
            onChange={handleChange}
            placeholder="Your message here..."
          />
          {errors.message && <ErrorMessage>{errors.message}</ErrorMessage>}
        </FormGroup>
        
        <SubmitButton type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </SubmitButton>
      </ContactForm>
      
      <ContactInfo>
  <InfoItem>
    <InfoLabel>Address:</InfoLabel>
    <InfoContent>123 Theme Street, React City, TS 12345</InfoContent>
  </InfoItem>

  <InfoItem>
    <InfoLabel>Phone:</InfoLabel>
    <InfoContent>(123) 456-7890</InfoContent>
  </InfoItem>

  <InfoItem>
    <InfoLabel>Email:</InfoLabel>
    <InfoContent>contact@themeswitcher.com</InfoContent>
  </InfoItem>

  <InfoItem>
    <InfoLabel>Hours:</InfoLabel>
    <InfoContent>Monday - Friday: 9am - 5pm</InfoContent>
  </InfoItem>
</ContactInfo>
    </ContactContainer>
  );
};

export default Contact;