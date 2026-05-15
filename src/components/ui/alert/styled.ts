import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const StyledAlert = styled.div<{ $isError: boolean; $isOff: boolean }>`
  visibility: ${({ $isOff }) => ($isOff ? 'hidden' : 'visible')};
  padding: 1rem;
  font-size: 0.75rem;
  font-weight: 700;
  line-height: 1rem;
  max-width: max-content;
  border-radius: 1.5rem;
  color: ${({ theme, $isError }) =>
    !$isError ? theme.colors.primary : '#ffffff'};
  background-color: ${({ theme, $isError }) =>
    !$isError ? theme.colors.primaryLight : theme.colors.error};
  box-shadow: 0 4px 12px ${({ theme }) => theme.colors.shadow};
  opacity: ${({ $isOff }) => ($isOff ? '0' : '1')};
  transition:
    opacity 0.2s ease-out,
    visibility ${({ $isOff }) => ($isOff ? '0.2s' : '0s')};
  z-index: 1;

  @media (min-width: ${Breakpoints.Desktop}) {
    padding: 1.5rem;
    font-size: 1rem;
    line-height: 1.25rem;
    border-radius: 2rem;
  }
`;
