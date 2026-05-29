import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const AlertWrapper = styled.div`
  position: absolute;
  top: 1.25rem;
  right: 0;
  z-index: 1;
`;

export const SignupButton = styled.button`
  border: none;
  background-color: #00000000;
  color: ${({ theme }) => theme.colors.primary};
  text-decoration: underline;
  transition: color 0.2s ease-out;
  margin-top: 4rem;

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
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  width: 100%;

  @media (min-width: ${Breakpoints.Desktop}) {
    gap: 3rem;
  }
`;
