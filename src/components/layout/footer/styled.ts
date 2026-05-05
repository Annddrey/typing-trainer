import { Li, Ul } from '@/components/styled';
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
  gap: 0.625rem;
`;

export const FooterNavItem = styled(Li)`
  transition: color 0.2s ease-out;
  color: ${({ theme }) => theme.colors.textSecondary};

  &:hover {
    color: ${({ theme }) => theme.colors.primaryHover};
  }

  &:active {
    color: ${({ theme }) => theme.colors.primaryLight};
  }
`;
