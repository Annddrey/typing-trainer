import styled, { css } from 'styled-components';
import { Breakpoints } from '@/consts';

export type ButtonsTypes = 'primary' | 'secondary' | undefined;

export const SpanForArrow = styled.span`
  display: flex;
  width: 1rem;
  height: 0.5rem;
  margin-left: 1rem;
  color: ${({ theme }) => theme.colors.primary};
  transition: all 0.18s ease-in-out;
  @media (min-width: 1440px) {
    width: 1.25rem;
    height: 0.625rem;
    margin-left: 1.125rem;
  }
`;

const baseStyles = css`
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 2.9rem;
  max-width: 18.75rem;
  min-height: 2.125rem;
  width: fit-content;
  border-radius: 1.5625rem;
  font-family: inherit;
  font-weight: 700;
  line-height: 1;
  padding: 0.5rem 1rem;
  box-sizing: border-box;
  transition: all 0.18s ease-in-out;
  &:hover > ${SpanForArrow} {
    color: inherit;
    transition: all 0.18s ease-in-out;
  }
  @media (min-width: ${Breakpoints.Desktop}) {
    padding: 0.75rem 1.25rem;
    font-size: 1rem;
  }
`;

const PrimaryButtonStyles = css`
  ${baseStyles}
  color: ${({ theme }) => theme.colors.textButtonDark};
  background-color: ${({ theme }) => theme.colors.primary};
  & > ${SpanForArrow} {
    color: inherit;
  }
  &:hover {
    background-color: ${({ theme }) => theme.colors.primaryHover};
  }
  &:active {
    background-color: ${({ theme }) => theme.colors.primaryLight};
  }
`;

const SecondaryButtonStyles = css`
  ${baseStyles}
  color: ${({ theme }) => theme.colors.primary};
  border: 0.125rem solid ${({ theme }) => theme.colors.primary};
  background-color: #00000000;
  padding-top: 0.5rem;
  padding-bottom: 0.5rem;
  & > ${SpanForArrow} {
    color: inherit;
  }
  &:hover {
    color: ${({ theme }) => theme.colors.primaryHover};
    border-color: ${({ theme }) => theme.colors.primaryHover};
    background-color: #00000000;
  }
  &:active {
    color: ${({ theme }) => theme.colors.primaryLight};
    border-color: ${({ theme }) => theme.colors.primaryLight};
    background-color: #00000000;
  }
  @media (min-width: ${Breakpoints.Desktop}) {
    padding-top: 0.75rem;
    padding-bottom: 0.75rem;
  }
`;

const DefaultButtonStyles = css`
  ${baseStyles}
  color: ${({ theme }) => theme.colors.textButtonDark};
  background-color: ${({ theme }) => theme.colors.buttonDark};
  &:hover {
    background-color: ${({ theme }) => theme.colors.primaryHover};
  }
  &:active {
    background-color: ${({ theme }) => theme.colors.primaryLight};
  }
`;

type StyledButtonProps = {
  $buttonStyle: ButtonsTypes;
};

export const StyledButton = styled.button<StyledButtonProps>`
  ${({ $buttonStyle }) => {
    if ($buttonStyle === 'primary') {
      return PrimaryButtonStyles;
    } else if ($buttonStyle === 'secondary') {
      return SecondaryButtonStyles;
    }
    return DefaultButtonStyles;
  }}
`;
