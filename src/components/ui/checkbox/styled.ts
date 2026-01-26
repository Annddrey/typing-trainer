import styled from 'styled-components';
import { VisuallyHiddenInput } from '@/components/styled';
import { Breakpoints } from '@/consts';

export const StyeldCheckbox = styled.label`
  position: relative;
  display: inline-flex;
  align-items: center;
  cursor: pointer;
`;

export const CheckboxWrapper = styled.div`
  position: relative;
`;

export const CustomCheckbox = styled.div`
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 0.5rem;
  border: 0.125rem solid ${({ theme }) => theme.colors.borderStrong};
  box-sizing: border-box;
  transition: border-color 0.2s ease-out;

  ${VisuallyHiddenInput} + &::before {
    content: '';
    position: absolute;
    left: 50%;
    top: 50%;
    width: 0.875rem;
    height: 0.5625rem;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 16 11' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0.278131 5.15252C-0.0927101 4.76871 -0.0927103 4.14643 0.278131 3.76262C0.648972 3.37881 1.25022 3.37881 1.62106 3.76262L5.64987 7.93233C6.02071 8.31614 6.62196 8.31614 6.9928 7.93233L14.3789 0.287859C14.7498 -0.0959529 15.351 -0.0959529 15.7219 0.287859C16.0927 0.67167 16.0927 1.29395 15.7219 1.67776L6.9928 10.7121C6.62196 11.096 6.02071 11.096 5.64987 10.7121L0.278131 5.15252Z' fill='${({
      theme,
    }) => encodeURIComponent(theme.colors.primary)}'/%3E%3C/svg%3E%0A");
    background-size: contain;
    background-repeat: no-repeat;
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

  ${StyeldCheckbox}:hover > ${CheckboxWrapper} > & {
    border-color: ${({ theme }) => theme.colors.primaryHover};
  }

  ${StyeldCheckbox}:active > ${CheckboxWrapper} > & {
    border-color: ${({ theme }) => theme.colors.primaryLight};
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    width: 1.875rem;
    height: 1.875rem;
    border-radius: 0.625rem;

    ${VisuallyHiddenInput} + &::before {
      width: 1.25rem;
      height: 0.8125rem;
    }
  }
`;

export const TextWrapper = styled.span`
  margin-left: 0.875rem;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.textSecondary};

  @media (min-width: ${Breakpoints.Desktop}) {
    margin-left: 1.25rem;
    font-size: 1rem;
  }
`;
