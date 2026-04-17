import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const Sectioninner = styled.div`
  padding: 2.5rem 0;
`;

export const HeadingWrapper = styled.div`
  max-width: 34.5rem;

  & > * {
    letter-spacing: -0.03em;
  }
`;

export const Br = styled.br`
  display: none;

  @media (min-width: ${Breakpoints.Tablet}) {
    display: inline;
  }
`;
