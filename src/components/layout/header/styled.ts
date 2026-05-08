import { Li, Ul } from '@/components/styled';
import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const StyledHeader = styled.header`
  position: relative;
  padding: 0.75rem 0;
`;

export const HeaderInner = styled.div`
  display: flex;
  align-items: center;
`;

export const LogoWrapper = styled.div`
  margin-right: 1rem;
`;

export const NavButtonWrapper = styled.div`
  display: none;

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    display: block;
    position: absolute;
    right: ${({ theme }) => theme.pageSpacing.basic};
  }
`;

export const HeaderMenuWrapper = styled.div<{ $isOpened: boolean }>`
  @media (max-width: ${Breakpoints.OnlyMobile}) {
    position: absolute;
    display: ${({ $isOpened }) => ($isOpened ? 'flex' : 'none')};
    top: 100%;
    left: -${({ theme }) => theme.pageSpacing.basic};
    right: -${({ theme }) => theme.pageSpacing.basic};
    flex-direction: column;
    background-color: ${({ theme }) => theme.colors.bg};
    border-radius: 4rem;
    overflow: hidden;
    box-shadow: 0 0 1rem ${({ theme }) => theme.colors.shadow};
    z-index: 1;
  }

  @media (min-width: ${Breakpoints.Tablet}) {
    display: flex;
    flex-direction: row;
    align-items: center;
    width: 100%;
  }
`;

export const NavWrapper = styled.div``;

export const UserMenuList = styled(Ul)`
  margin: 0 auto;
  display: flex;
  flex-direction: column;

  @media (min-width: ${Breakpoints.Tablet}) {
    margin: 0;
    margin-left: auto;
    flex-direction: row;
    flex-wrap: wrap;
    gap: 1rem;
  }
`;

export const UserMenuItem = styled(Li)`
  @media (max-width: ${Breakpoints.OnlyMobile}) {
    padding: 1rem 0;
  }
`;

export const LoginButtonImgWrapper = styled.span`
  height: auto;
  width: 1rem;
  margin-right: 0.625rem;
  line-height: 0;
`;

export const DropdownMenuItem = styled.span`
  font-family: 'Inter', sans-serif;
  display: block;
  padding: 0.75rem 0;
  text-align: center;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.textSecondary};

  &: hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;
