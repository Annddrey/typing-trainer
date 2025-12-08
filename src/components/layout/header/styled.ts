import styled from 'styled-components';
import { Ul, Li, A } from '@/components/styled';

export const StyledHeader = styled.header`
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 5px 0;
  min-height: 58px;
  box-sizing: border-box;
`;

export const HeaderWrapper = styled.div`
  display: grid;
  grid-template-columns: auto 1fr auto;
  column-gap: 20px;
`;

export const LogoWrapper = styled.div``;

export const NavWrapper = styled.div`
  justify-self: center;
`;

export const UserMenu = styled(Ul)``;

export const UserMenuItem = styled(Li)``;

export const UserMenuLink = styled(A)``;
