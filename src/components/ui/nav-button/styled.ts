import styled, { css } from 'styled-components';
import { Breakpoints } from '@/consts';

const BurgerStyles = css`
  &::before {
    content: '';
    position: absolute;
    top: 0.3125rem;
    left: 0.3125rem;
    right: 0.3125rem;
    height: 0.125rem;
    border-radius: 0.125rem;
    background-color: ${({ theme }) => theme.colors.textPrimary};
    box-shadow:
      0 0.5rem 0 ${({ theme }) => theme.colors.textPrimary},
      0 1rem 0 ${({ theme }) => theme.colors.textPrimary};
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
    background-color: ${({ theme }) => theme.colors.textPrimary};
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
    background-color: ${({ theme }) => theme.colors.textPrimary};
  }
`;

export const StyledNavButton = styled.button<{
  $isOpen: boolean;
}>`
  position: relative;
  display: none;
  width: 1.5rem;
  height: 1.125rem;
  border: none;
  padding: 0.3125rem;
  cursor: pointer;
  box-sizing: content-box;
  background-color: #ffffff00;

  ${({ $isOpen }) => ($isOpen ? XStyles : BurgerStyles)}

  @media (max-width: ${Breakpoints.OnlyMobile}) {
    display: block;
  }
`;
