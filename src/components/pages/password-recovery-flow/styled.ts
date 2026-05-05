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

export const AlignmentWrapper = styled.div`
  margin: 0 auto;
`;
