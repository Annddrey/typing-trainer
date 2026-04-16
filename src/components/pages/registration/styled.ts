import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const ButtonsWrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  padding-top: 1rem;
  align-items: end;
  flex-wrap: wrap;
  gap: 0.3125rem;
  width: 100%;
  margin-top: 2.25rem;

  @media (min-width: ${Breakpoints.Desktop}) {
    gap: 1rem;
  }
`;

export const CodeTimer = styled.span`
  position: absolute;
  top: 0;
  left: 0;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const AlertWrapper = styled.div`
  position: absolute;
  top: 1.25rem;
  right: 0;
  z-index: 1;
`;
