import { VisuallyHiddenInput } from '@/components/styled';
import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const StyledRadio = styled.label`
  position: relative;
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const RadioWrapper = styled.div`
  position: relative;
  margin-right: 1rem;
`;

export const CustomRadio = styled.div`
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 50%;
  border: 0.125rem solid ${({ theme }) => theme.colors.borderStrong};
  box-sizing: border-box;
  transition: border-color 0.2s ease-out;

  ${VisuallyHiddenInput} + &::before {
    content: '';
    position: absolute;
    left: 50%;
    top: 50%;
    width: 0.75rem;
    height: 0.75rem;
    border-radius: 50%;
    background-color: ${({ theme }) => theme.colors.primary};
    translate: -50% -50%;
    scale: 0;
    opacity: 0;
    transition:
      scale 0.1s ease-out,
      opacity 0.2s ease-out;
  }

  ${VisuallyHiddenInput}:checked + &::before {
    scale: 1;
    opacity: 1;
  }

  ${VisuallyHiddenInput}:focus-visible + & {
    outline: 0.125rem solid #0549af;
  }

  ${StyledRadio}:hover > ${RadioWrapper} > & {
    border-color: ${({ theme }) => theme.colors.primaryHover};
  }

  ${StyledRadio}:active > ${RadioWrapper} > & {
    border-color: ${({ theme }) => theme.colors.primaryLight};
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    width: 1.875rem;
    height: 1.875rem;

    ${VisuallyHiddenInput} + &::before {
      width: 1rem;
      height: 1rem;
    }
  }
`;
