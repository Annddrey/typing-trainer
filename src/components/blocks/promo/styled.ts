import styled from 'styled-components';
import { Breakpoints } from '@/consts';

export const SectionInner = styled.div`
  display: flex;
  flex-direction: column;
  padding: 2.5rem 0;
  gap: 2.5rem;

  @media (min-width: ${Breakpoints.Tablet}) {
    padding: 5rem 0;
    gap: 2.5rem;
  }
`;

export const TitleWrapper = styled.div`
  max-width: 26.5625rem;

  @media (min-width: ${Breakpoints.Tablet}) {
    max-width: 42.5rem;
    margin-bottom: 32px;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    max-width: 56.25rem;
    margin-bottom: 0;
  }
`;

export const StyledImg = styled.img`
  width: 100%;
  height: auto;
  border-radius: 1rem;

  @media (min-width: ${Breakpoints.Tablet}) {
    border-radius: 1.25rem;
  }
`;
