import styled, { css } from 'styled-components';
import { Ul, Li, A } from '@/components/styled';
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
      left: 12px;
      right: 12px;
      bottom: 0;
      height: 2px;
      border-radius: 2px;
      background-color: #16a34a;
    }
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    &::before {
      left: 22px;
      right: 22px;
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
  border-bottom: 1px solid #e5e7eb;

  &:hover {
    color: #15803d;
    border-color: #15803d;
  }

  &:active {
    color: #dcfce7;
    border-color: #dcfce7;
  }

  &:hover::before {
    background-color: #15803d;
  }

  &:active::before {
    background-color: #dcfce7;
  }

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    color: ${(props) => (props.$isCurrentPage ? '#16A34A' : '')};
    &:first-child {
      border-top: 1px solid #e5e7eb;
    }
  }

  @media (min-width: ${Breakpoints.Tablet}) {
    border: none;
  }

  ${(props) => (props.$isCurrentPage ? CurrentPageNavLine : '')}
`;

export const NavLink = styled(A)<Props>`
  display: block;
  padding: 12px;
  line-height: 1;

  @media (min-width: ${Breakpoints.Tablet}) {
    padding: 10px 12px;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    padding: 13px 22px;
    font-size: 16px;
  }
`;
