import styled from 'styled-components';
import { Ul, Li, A } from '@/components/styled';
import { Breakpoints } from '@/consts';
import { theme } from '@/themes';

interface Props {
  $isActive: boolean;
}

export const StyledHeader = styled.header`
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 58px;
  box-sizing: border-box;
`;

export const HeaderWrapper = styled.div`
  position: relative;
  height: 100%;
  padding: 0 20px;
`;

export const HeaderInner = styled.div`
  display: grid;
  grid-template-columns: 1fr 0 4fr 1fr;
  column-gap: 20px;
  height: 100%;

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    position: absolute;
    top: 100%;
    left: 20px;
    right: 20px;
    grid-template-columns: 1fr;
    height: auto;
  }
`;

export const LogoWrapper = styled.div`
  ${(props) => props.theme.mixsins.flexCenterH}

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    position: absolute;
    top: -29px;
    left: 0;
    transform: translateY(-50%);
  }
`;
export const NavButtonWrapper = styled.div`
  ${(props) => props.theme.mixsins.flexCenterH}

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    position: absolute;
    top: -29px;
    right: 0;
    transform: translateY(-50%);
  }
`;

export const NavWrapper = styled.div<Props>`
  ${(props) => props.theme.mixsins.flexCenter}

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    display: ${(porps) => (porps.$isActive ? 'block' : 'none')};
  }
`;

export const UserMenu = styled(Ul)<Props>`
  ${(props) => props.theme.mixsins.flexCenter}

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    display: ${(porps) => (porps.$isActive ? 'flex' : 'none')};
  }

  @media (min-width: ${Breakpoints.Tablet}) {
    justify-content: end;
  }
`;

export const UserMenuItem = styled(Li)``;

export const UserMenuLink = styled(A)``;
