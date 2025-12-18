import styled from 'styled-components';
import { Ul, Li, DefaultLink } from '@/components/styled';
import { Breakpoints } from '@/consts';

interface Props {
  $isActive: boolean;
}

export const StyledHeader = styled.header`
  display: flex;
  flex-direction: column;
  justify-content: center;
  color: ${(props) => props.theme.colors.textPrimary};
  background-color: ${(props) => props.theme.colors.surface};
  box-shadow: 0 2px 4px #00000012;
  z-index: 1;

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    min-height: 3.125rem;
  }
`;

export const HeaderWrapper = styled.div<Props>`
  position: relative;
  min-height: inherit;
  padding: ${({ theme }) => theme.spacing.xs}
    ${({ theme }) => theme.pageSpacing.basic};
  box-sizing: border-box;

  @media (min-width: ${Breakpoints.Tablet}) {
    margin: 0 ${({ theme }) => theme.pageSpacing.tabletMargin};
  }
  @media (min-width: ${Breakpoints.Desktop}) {
    max-width: 77.5rem;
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
    box-shadow: 0 2px 4px #00000012;
    background-color: ${(props) => props.theme.colors.surface};
  }
`;

export const LogoWrapper = styled.div`
  ${(props) => props.theme.mixsins.flexCenterV}

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    position: absolute;
    top: -1.5625rem;
    left: ${({ theme }) => theme.pageSpacing.basic};
    transform: translateY(-50%);
  }
`;
export const NavButtonWrapper = styled.div`
  @media (max-width: ${Breakpoints.OnlyMobile}) {
    position: absolute;
    top: -1.5625rem;
    right: ${({ theme }) => theme.pageSpacing.basic};
    transform: translateY(-50%);
    margin-right: -0.3125rem;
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
    border-color: ${(props) => props.theme.colors.primaryHover};
  }

  &:active {
    border-color: ${(props) => props.theme.colors.primaryLight};
  }

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    border-bottom: 0.063rem solid ${(props) => props.theme.colors.borderStrong};
  }

  @media (min-width: ${Breakpoints.Tablet}) {
    text-align: end;
    border: none;
  }
`;

export const UserMenuLink = styled(DefaultLink)`
  ${(props) => props.theme.mixsins.flexCenter}
  padding: ${({ theme }) => theme.spacing.sm};
  line-height: 1;

  &:hover {
    color: ${(props) => props.theme.colors.primaryHover};
    border-color: ${(props) => props.theme.colors.primaryHover};
  }

  &:active {
    color: ${(props) => props.theme.colors.primaryLight};
    border-color: ${(props) => props.theme.colors.primaryLight};
  }

  @media (min-width: ${Breakpoints.Tablet}) {
    padding: ${({ theme }) => theme.spacing.xs}
      ${({ theme }) => theme.spacing.sm};
    border-radius: 1.25rem;
    color: ${(props) => props.theme.colors.primary};
    border: 0.125rem solid ${(props) => props.theme.colors.primary};
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    padding: ${({ theme }) => theme.spacing.xsm}
      ${({ theme }) => theme.spacing.smd};
    font-size: ${({ theme }) => theme.spacing.sm};
    border-radius: 1.5rem;
  }
`;

export const LinkImgWrapper = styled.div`
  margin-right: 8px;

  @media (min-width: ${Breakpoints.Tablet}) {
    display: none;
  }
`;
