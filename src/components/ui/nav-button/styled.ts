import styled, { css } from 'styled-components';
import { Breakpoints } from '@/consts';

interface Props {
  $isClosed: boolean;
}

const BurgerStyles = css`
  &::before {
    content: '';
    position: absolute;
    top: 5px;
    left: 5px;
    right: 5px;
    height: 2px;
    border-radius: 2px;
    background-color: #171717;
    box-shadow:
      0 8px 0 #171717,
      0 16px 0 #171717;
  }
`;
const XStyles = css`
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 5px;
    right: 5px;
    height: 2px;
    border-radius: 2px;
    transform: rotate(45deg);
    background-color: #171717;
  }

  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 5px;
    right: 5px;
    height: 2px;
    border-radius: 2px;
    transform: rotate(-45deg);
    background-color: #171717;
  }
`;

export const StyledNavButton = styled.button<Props>`
  position: relative;
  display: none;
  width: 24px;
  height: 18px;
  border: none;
  padding: 5px;
  cursor: pointer;
  box-sizing: content-box;
  background-color: #ffffff00;

  ${(props) => (props.$isClosed ? BurgerStyles : XStyles)}

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    display: block;
  }
`;
