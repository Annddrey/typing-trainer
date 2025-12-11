import styled from 'styled-components';
import { Ul, Li, A } from '@/components/styled';
import { Breakpoints } from '@/consts';

interface Props {
  $isActive: boolean;
}

export const StyledHeader = styled.header`
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 58px;
  box-shadow: 0 2px 4px #00000012;

  @media (min-width: ${Breakpoints.Desktop}) {
    min-height: 80px;
  }
`;

export const HeaderWrapper = styled.div<Props>`
  position: relative;
  min-height: inherit;
  padding: 0 20px;

  @media (min-width: ${Breakpoints.Tablet}) {
    margin: 0 20px;
  }
  @media (min-width: ${Breakpoints.Desktop}) {
    max-width: 1200px;
    margin: 0 auto;
    width: 100%;
  }
`;

export const HeaderInner = styled.div`
  display: grid;
  grid-template-columns: 1fr 0 4fr 1fr;
  height: 100%;

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    grid-template-columns: 1fr;
    height: auto;
    background-color: #ffffff;
  }
`;

export const LogoWrapper = styled.div`
  ${(props) => props.theme.mixsins.flexCenterV}

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    position: absolute;
    top: -29px;
    left: 20px;
    transform: translateY(-50%);
  }
`;
export const NavButtonWrapper = styled.div`
  @media (max-width: ${Breakpoints.OnlyMobile}) {
    position: absolute;
    top: -29px;
    right: 20px;
    transform: translateY(-50%);
    margin-right: -5px;
  }
`;

export const NavWrapper = styled.div<Props>`
  ${(props) => props.theme.mixsins.flexCenter}

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    display: ${(porps) => (porps.$isActive ? 'block' : 'none')};
  }
`;

export const UserMenu = styled(Ul)<Props>`
  display: flex;
  flex-direction: column;

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    flex-direction: column;
    display: ${(porps) => (porps.$isActive ? 'flex' : 'none')};
  }

  @media (min-width: ${Breakpoints.Tablet}) {
    ${(props) => props.theme.mixsins.flexCenterV}
    justify-content: end;
    flex-direction: row;
  }
`;

export const UserMenuItem = styled(Li)`
  text-align: center;
  box-sizing: border-box;

  &:hover {
    border-color: #15803d;
  }

  &:active {
    border-color: #dcfce7;
  }

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    border-bottom: 1px solid #e5e7eb;
  }

  @media (min-width: ${Breakpoints.Tablet}) {
    text-align: end;
    border: none;
  }
`;

export const UserMenuLink = styled(A)`
  ${(props) => props.theme.mixsins.flexCenter}
  padding: 12px;
  line-height: 1;

  &:hover {
    color: #15803d;
    border-color: #15803d;
  }

  &:active {
    color: #dcfce7;
    border-color: #dcfce7;
  }

  @media (min-width: ${Breakpoints.Tablet}) {
    padding: 8px 16px;
    border-radius: 25px;
    color: #16a34a;
    border: 2px solid #16a34a;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    padding: 11px 20px;
    font-size: 16px;
  }
`;

export const LinkImgWrapper = styled.div`
  margin-right: 8px;

  @media (min-width: ${Breakpoints.Tablet}) {
    display: none;
  }
`;
