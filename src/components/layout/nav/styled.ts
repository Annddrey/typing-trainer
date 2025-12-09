import styled from 'styled-components';
import { Ul, Li, A } from '@/components/styled';
import { Breakpoints } from '@/consts';

export const StyledNav = styled.nav``;

export const StyledUl = styled(Ul)`
  display: flex;
  flex-wrap: wrap;

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    flex-direction: column;
  }
`;

export const StyledLi = styled(Li)`
  text-align: center;
`;

export const NavLink = styled(A)``;

export const UserMenu = styled(Ul)``;

export const UserMenuItem = styled(Li)``;
