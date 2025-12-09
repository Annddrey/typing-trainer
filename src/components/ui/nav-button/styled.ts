import styled from 'styled-components';
import { Breakpoints } from '@/consts';

export const StyledNavButton = styled.button`
  display: none;

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    display: block;
  }
`;
