import styled, { css } from 'styled-components';
import { Breakpoints } from '@/consts';

interface Props {
  $isClosed: boolean;
}

const BurgerStyles = css`
  &::before {
    content: '';
    position: absolute;
    top: 0.3125rem;
    left: 0.3125rem;
    right: 0.3125rem;
    height: 0.125rem;
    border-radius: 0.125rem;
    background-color: ${(props) => props.theme.colors.textPrimary};
    box-shadow:
      0 0.5rem 0 ${(props) => props.theme.colors.textPrimary},
      0 1rem 0 ${(props) => props.theme.colors.textPrimary};
  }
`;
const XStyles = css`
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 0.3125rem;
    right: 0.3125rem;
    height: 0.125rem;
    border-radius: 0.125rem;
    transform: rotate(45deg);
    background-color: ${(props) => props.theme.colors.textPrimary};
  }

  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 0.3125rem;
    right: 0.3125rem;
    height: 0.125rem;
    border-radius: 0.125rem;
    transform: rotate(-45deg);
    background-color: ${(props) => props.theme.colors.textPrimary};
  }
`;

export const StyledNavButton = styled.button<Props>`
  position: relative;
  display: none;
  width: 1.5rem;
  height: 1.125rem;
  border: none;
  padding: 0.3125rem;
  cursor: pointer;
  box-sizing: content-box;
  background-color: #ffffff00;

  ${(props) => (props.$isClosed ? BurgerStyles : XStyles)}

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    display: block;
  }
`;
