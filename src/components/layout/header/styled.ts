import { Li, Ul } from '@/components/styled';
import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const StyledHeader = styled.header`
  padding: 0.75rem 0;
`;

export const HeaderInner = styled.div`
  position: relative;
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
    right: 0;
    margin-right: -0.3125rem;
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
    padding: 1.25rem 0;
    background-color: ${({ theme }) => theme.colors.bg};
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

export const UserMenuItem = styled(Li)``;

export const ProfileListItem = styled.span``;

export const LoginButtonImgWrapper = styled.span`
  height: auto;
  width: 1rem;
  margin-right: 0.625rem;
  line-height: 0;
`;
