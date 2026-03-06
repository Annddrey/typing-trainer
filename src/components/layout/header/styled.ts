import styled from 'styled-components';
import { Ul, Li, DefaultLink } from '@/components/styled';
import { Breakpoints } from '@/consts';

interface Props {
  $isActive: boolean;
}

export const StyledHeader = styled.header`
  color: ${({ theme }) => theme.colors.textPrimary};
  background-color: ${({ theme }) => theme.colors.surface};
  box-shadow: 0 0.125rem 0.25rem ${({ theme }) => theme.colors.shadow};
  z-index: 1;

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    min-height: 3.125rem;
  }
`;

export const HeaderWrapper = styled.div<Props>`
  position: relative;
  height: 100%;
  padding: 0.5rem ${({ theme }) => theme.pageSpacing.basic};
  box-sizing: border-box;

  @media (min-width: ${Breakpoints.Tablet}) {
    margin: 0 ${({ theme }) => theme.pageSpacing.tabletMargin};
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    max-width: 77.5rem;
    margin: 0 auto;
    padding-top: 0.75rem;
    padding-bottom: 0.75rem;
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
    background-color: ${({ theme }) => theme.colors.surface};
  }
`;

export const LogoWrapper = styled.div`
  ${({ theme }) => theme.mixsins.flexCenterV}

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
  ${({ theme }) => theme.mixsins.flexCenter}

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    display: ${({ $isActive }) => ($isActive ? 'block' : 'none')};
  }
`;

export const UserMenu = styled(Ul)<Props>`
  display: flex;y;
  flex-direction: column;

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    flex-direction: column;
    display: ${({ $isActive }) => ($isActive ? 'flex' : 'none')};
  }

  @media (min-width: ${Breakpoints.Tablet}) {
    ${({ theme }) => theme.mixsins.flexCenterV}
    justify-content: end;
    flex-direction: row;
  }
`;

export const UserMenuItem = styled(Li)`
  text-align: center;
  box-sizing: border-box;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primaryHover};
  }

  &:active {
    border-color: ${({ theme }) => theme.colors.primaryLight};
  }

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    border-bottom: 0.063rem solid ${({ theme }) => theme.colors.borderStrong};
  }

  @media (min-width: ${Breakpoints.Tablet}) {
    text-align: end;
    border: none;
  }
`;

export const UserMenuLink = styled(DefaultLink)`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: ${({ theme }) => theme.spacing.sm};
  line-height: 1;
  transition: all 0.15s ease-in-out;

  &:hover {
    color: ${({ theme }) => theme.colors.primaryHover};
    border-color: ${({ theme }) => theme.colors.primaryHover};
  }

  &:active {
    color: ${({ theme }) => theme.colors.primaryLight};
    border-color: ${({ theme }) => theme.colors.primaryLight};
  }

  @media (min-width: ${Breakpoints.Tablet}) {
    padding: ${({ theme }) => theme.spacing.xs}
      ${({ theme }) => theme.spacing.sm};
    border-radius: 1.25rem;
    color: ${({ theme }) => theme.colors.primary};
    border: 0.125rem solid ${({ theme }) => theme.colors.primary};
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    padding: ${({ theme }) => theme.spacing.xsm}
      ${({ theme }) => theme.spacing.smd};
    font-size: ${({ theme }) => theme.spacing.sm};
    border-radius: 1.5rem;
  }
`;

export const LinkImgWrapper = styled.div`
  width: 0.625rem;
  height: auto;
  margin-right: 0.5rem;

  @media (min-width: ${Breakpoints.Desktop}) {
    width: 0.75rem;
  }
`;
