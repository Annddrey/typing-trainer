import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const StyledAlert = styled.div<{ $isError: boolean; $isOff: boolean }>`
  display: ${({ $isOff }) => ($isOff ? 'none' : 'block')};
  padding: 1rem;
  font-size: 0.75rem;
  line-height: 1rem;
  color: ${({ theme }) => theme.colors.textPrimary};
  background-color: ${({ theme, $isError }) =>
    !$isError ? theme.colors.primaryLight : theme.colors.error};

  @media (min-width: ${Breakpoints.Desktop}) {
    padding: 1.5rem;
    font-size: 1rem;
    line-height: 1.25rem;
  }
`;
