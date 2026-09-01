import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const StatItemStyled = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 0.375rem 0.75rem;
  font-size: 1.25rem;
  font-weight: 500;
  line-height: 1;
  border-radius: 1.75rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  background-color: ${({ theme }) => theme.colors.secondary};
  box-sizing: border-box;

  @media (min-width: ${Breakpoints.Desktop}) {
    font-size: 1.5rem;
    padding: 0.5rem 1rem;
  }
`;
