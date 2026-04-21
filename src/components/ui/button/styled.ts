import styled, { css } from 'styled-components';
import { Breakpoints } from '@/consts';

export type ButtonsTypes = 'primary' | 'secondary' | undefined;

export const SpanForArrow = styled.span`
  display: flex;
  width: 1rem;
  height: 0.5rem;
  margin-left: 1rem;
  color: ${({ theme }) => theme.colors.primary};
  transition: color 0.2s ease-out;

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
  padding: 0.5rem 1.125rem;
  transition:
    background-color 0.2s ease-out,
    border-color 0.2s ease-out,
    color 0.2s ease-out;
  border: none;
  box-sizing: border-box;
  cursor: pointer;

  &:hover > ${SpanForArrow} {
    color: inherit;
  }

  &:disabled {
    opacity: 35%;
    cursor: auto;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    padding: 0.75rem 1.25rem;
    font-size: 1rem;
  }
`;

const PrimaryButtonStyles = css`
  ${baseStyles}

  && {
    color: ${({ theme }) => theme.colors.textPrimaryDarkBg};
    background-color: ${({ theme }) => theme.colors.primary};

    & > ${SpanForArrow} {
      color: inherit;
    }

    &:hover {
      background-color: ${({ theme }) => theme.colors.primaryHover};
    }

    &:active:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.primaryLight};
    }
  }
`;

const SecondaryButtonStyles = css`
  ${baseStyles}

  && {
    color: ${({ theme }) => theme.colors.primary};
    border: 0.125rem solid ${({ theme }) => theme.colors.primary};
    background-color: #00000000;
    padding: 0.5rem 1rem;

    & > ${SpanForArrow} {
      color: inherit;
    }

    &:hover {
      color: ${({ theme }) => theme.colors.primaryHover};
      border-color: ${({ theme }) => theme.colors.primaryHover};
    }

    &:active:not(:disabled) {
      color: ${({ theme }) => theme.colors.primaryLight};
      border-color: ${({ theme }) => theme.colors.primaryLight};
      background-color: #00000000;
    }

    @media (min-width: ${Breakpoints.Desktop}) {
      padding: 0.625rem 1.125rem;
    }
  }
`;

const DefaultButtonStyles = css`
  ${baseStyles}
  color: ${({ theme }) => theme.colors.textPrimaryDarkBg};
  background-color: ${({ theme }) => theme.colors.buttonDark};

  &:hover {
    background-color: ${({ theme }) => theme.colors.primaryHover};
  }

  &:active:not(:disabled) {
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
