import styled, { css } from 'styled-components';
import { Ul, Li, DefaultLink } from '@/components/styled';
import { Breakpoints } from '@/consts';

interface Props {
  $isCurrentPage?: boolean;
}

const CurrentPageNavLine = css`
  position: relative;

  @media (min-width: ${Breakpoints.Tablet}) {
    &::before {
      content: '';
      position: absolute;
      left: 0.75rem;
      right: 0.75rem;
      bottom: 0;
      height: 0.125rem;
      border-radius: 0.125rem;
      background-color: ${(props) => props.theme.colors.primary};
    }
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    &::before {
      left: 1.5rem;
      right: 1.5rem;
    }
  }
`;

export const StyledNav = styled.nav``;

export const StyledUl = styled(Ul)`
  display: flex;
  flex-wrap: wrap;

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    flex-direction: column;
  }
`;

export const StyledLi = styled(Li)<Props>`
  text-align: center;
  box-sizing: border-box;
  border-bottom: 0.063rem solid ${(props) => props.theme.colors.borderStrong};

  &:hover {
    color: ${(props) => props.theme.colors.primaryHover};
    border-color: ${(props) => props.theme.colors.primaryHover};
  }

  &:active {
    color: ${(props) => props.theme.colors.primaryLight};
    border-color: ${(props) => props.theme.colors.primaryLight};
  }

  &:hover::before {
    background-color: ${(props) => props.theme.colors.primaryHover};
  }

  &:active::before {
    background-color: ${(props) => props.theme.colors.primaryLight};
  }

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    color: ${(props) =>
      props.$isCurrentPage ? props.theme.colors.primary : ''};
    &:first-child {
      border-top: 0.063rem solid ${(props) => props.theme.colors.borderStrong};
    }
  }

  @media (min-width: ${Breakpoints.Tablet}) {
    border: none;
  }

  ${(props) => (props.$isCurrentPage ? CurrentPageNavLine : '')}
`;

export const NavLink = styled(DefaultLink)<Props>`
  display: block;
  padding: ${({ theme }) => theme.spacing.sm};
  line-height: 1;

  @media (min-width: ${Breakpoints.Tablet}) {
    padding: ${({ theme }) => theme.spacing.xs}
      ${({ theme }) => theme.spacing.xsm};
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    padding: ${({ theme }) => theme.spacing.xsm}
      ${({ theme }) => theme.spacing.md};
    font-size: ${({ theme }) => theme.spacing.sm};
  }
`;
