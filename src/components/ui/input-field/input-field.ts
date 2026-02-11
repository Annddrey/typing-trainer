import { Breakpoints } from '@/consts';
import styled from 'styled-components';

const InputField = styled.input`
  height: 1.5rem;
  width: 100%;
  font-size: 0.75rem;
  border: 0.125rem solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: 1rem;
  padding: 0.125rem 0.4rem;
  box-sizing: border-box;
  transition: border-color 0.2s ease-out;

  &:-webkit-autofill {
    background-color: ${({ theme }) => theme.colors.primaryLight} !important;
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.textMuted};
  }

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
  }

  &:focus-visible {
    border-color: ${({ theme }) => theme.colors.primaryHover};
    outline: none;
  }

  &:active {
    border-color: ${({ theme }) => theme.colors.primaryLight};
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    height: 2rem;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    font-size: 1rem;
  }
`;

export default InputField;
