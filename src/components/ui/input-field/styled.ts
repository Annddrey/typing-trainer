import styled from 'styled-components';
import { Breakpoints } from '@/consts';

export const Label = styled.label`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, max-content) minmax(9.375rem, 1fr);
  align-items: center;
  width: 100%;
  font-size: 0.75rem;
  row-gap: 0.5rem;

  @media (min-width: ${Breakpoints.Desktop}) {
    font-size: 1rem;
  }
`;

export const ErrorText = styled.span`
  position: absolute;
  bottom: 102%;
  right: 0;
  font-size: 0.65rem;
  color: ${({ theme }) => theme.colors.error};
`;

export const LabelText = styled.span`
  font-weight: 500;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-right: 1.25rem;
  overflow-wrap: break-word;
  word-break: break-word;

  @media (min-width: ${Breakpoints.Desktop}) {
    margin-right: 1.875rem;
  }
`;

export const Input = styled.input<{ $height: number }>`
  height: 1.5rem;
  width: 100%;
  font-size: inherit;
  border: 0.125rem solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: 1.5rem;
  padding: 0.25rem 1rem;
  box-sizing: border-box;
  transition: border-color 0.2s ease-out;

  &:-webkit-autofill {
    background-color: ${({ theme }) => theme.colors.primaryLight} !important;
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.textMuted};
  }

  &:hover:not(:disabled) {
    border-color: ${({ theme }) => theme.colors.primary};
  }

  &:focus-visible {
    border-color: ${({ theme }) => theme.colors.primaryHover};
    outline: none;
  }

  &:active:not(:disabled) {
    border-color: ${({ theme }) => theme.colors.primaryLight};
  }

  &:disabled {
    opacity: 25%;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    height: ${({ theme, $height }) => $height / theme.oneRem}rem;
    font-size: 1rem;
  }
`;
