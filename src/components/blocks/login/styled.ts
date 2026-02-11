import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;

  @media (min-width: ${Breakpoints.Desktop}) {
    gap: 2.5rem;
  }
`;

export const Title = styled.h2`
  margin: 0 auto;
  font-size: 1.25rem;
  line-height: 1;
  color: ${({ theme }) => theme.colors.textPrimary};

  @media (min-width: ${Breakpoints.Desktop}) {
    font-size: 1.5rem;
  }
`;

export const FieldWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: start;
  border: none;
  gap: 1.5rem;
  margin: 0;
  padding: 0;
`;

export const Label = styled.label`
  position: relative;
  display: flex;
  width: 100%;
  font-size: 0.75rem;
  align-items: center;

  @media (min-width: ${Breakpoints.Desktop}) {
    font-size: 1rem;
  }
`;

export const ErrorText = styled.span`
  position: absolute;
  bottom: 100%;
  right: 0;
  font-size: 0.65rem;
  color: ${({ theme }) => theme.colors.error};
`;

export const LabelText = styled.span`
  font-weight: 500;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-right: 1.25rem;
`;

export const SignupButton = styled.button`
  border: none;
  background-color: #00000000;
  color: ${({ theme }) => theme.colors.primary};
  text-decoration: underline;
  transition: color 0.2s ease-in-out;

  &:hover {
    color: ${({ theme }) => theme.colors.primaryHover};
  }

  &:active {
    color: ${({ theme }) => theme.colors.primaryLight};
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    font-size: 1rem;
  }
`;

export const ButtonsWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.3125rem;
  width: 100%;

  @media (min-width: ${Breakpoints.Desktop}) {
    gap: 1rem;
  }
`;
