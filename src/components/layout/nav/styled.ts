import styled from 'styled-components';
import { Ul, Li, DefaultLink } from '@/components/styled';
import { Breakpoints } from '@/consts';

export const StyledNav = styled.nav``;

export const StyledUl = styled(Ul)`
  display: flex;
  flex-wrap: wrap;

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    flex-direction: column;
  }
`;

export const StyledLi = styled(Li)<{ $isCurrentPage?: boolean }>`
  text-align: center;
  box-sizing: border-box;
  color: ${({ theme, $isCurrentPage }) =>
    $isCurrentPage ? theme.colors.primary : theme.colors.textSecondary};

  transition:
    color 0.2s ease-out,
    background-color 0.2s ease-out;

  &:hover {
    color: ${({ theme }) => theme.colors.primaryHover};
  }

  &:active {
    color: ${({ theme }) => theme.colors.primaryLight};
  }

  &:hover::before {
    background-color: ${({ theme }) => theme.colors.primaryHover};
  }

  &:active::before {
    background-color: ${({ theme }) => theme.colors.primaryLight};
  }

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    &:hover {
      background-color: ${({ theme }) => theme.colors.surface};
    }
  }
`;

export const NavLink = styled(DefaultLink)<{ $isCurrentPage?: boolean }>`
  display: block;
  padding: 1rem;
  line-height: 1;
  font-weight: 500;
  outline-offset: -0.125rem;

  @media (min-width: ${Breakpoints.Tablet}) {
    padding: 0.5rem;
    font-size: 1rem;
  }
`;
