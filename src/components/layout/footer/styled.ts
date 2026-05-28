import { A, DefaultLink, Li, Ul } from '@/components/styled';
import { Breakpoints } from '@/consts';
import styled, { css } from 'styled-components';

const LayoutStyles = css`
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
  align-items: start;

  @media (min-width: ${Breakpoints.Tablet}) {
    flex-direction: row;
  }
`;
const Color = css`
  transition: color 0.2s ease-out;

  &:hover {
    color: ${({ theme }) => theme.colors.primaryHover};
  }

  &:active {
    color: ${({ theme }) => theme.colors.primaryLight};
  }
`;

export const StyledFooter = styled.footer`
  margin-top: auto;
  padding: 3.125rem 0;

  @media (min-width: ${Breakpoints.Tablet}) {
    padding: 6.25rem 0;
  }
`;

export const FooterInner = styled.div`
  ${LayoutStyles}
  gap: 2.5rem;

  @media (min-width: ${Breakpoints.Tablet}) {
    flex-direction: row;
  }
`;

export const SupportProjectWrapper = styled.div``;

export const SupportProjectList = styled(Ul)``;

export const FooterNavWrapper = styled.div`
  ${LayoutStyles}
  gap: 2.5rem;

  @media (min-width: ${Breakpoints.Tablet}) {
    margin-left: auto;
  }
`;

export const FooterNav = styled.nav`
  font-size: 1rem;
  font-weight: 500;
`;

export const FooterHeader = styled.h2`
  font-size: inherit;
  font-weight: inherit;
  color: ${({ theme }) => theme.colors.textPrimary};
  margin: 0;
  margin-bottom: 0.625rem;
`;

export const FooterNavList = styled(Ul)`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

export const FooterNavItem = styled(Li)`
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const StyledLink = styled(DefaultLink)`
  ${Color}
`;

export const StyledSvgA = styled(A)`
  display: block;
  width: 1.5rem;
  height: auto;
  padding: 0.25rem;
  transition: color 0.2s ease-out;

  ${Color}
`;

export const StyledA = styled(A)`
  ${Color}
`;
