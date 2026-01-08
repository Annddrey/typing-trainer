import styled from 'styled-components';
import { Breakpoints } from '@/consts';
import { DefaultLink } from '@/components/styled';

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

export const StyledButton = styled(DefaultLink)`
  ${({ theme }) => theme.mixsins.flexCenter}
  min-width: 6.875rem;
  max-width: 18.75rem;
  min-height: 2.125rem;
  width: fit-content;
  border-radius: 1.5625rem;
  font-weight: 700;
  line-height: 1;
  padding: ${({ theme }) => theme.spacing.xsm + ' ' + theme.spacing.sm};
  color: ${({ theme }) => theme.colors.textButtonDark};
  background-color: ${({ theme }) => theme.colors.buttonDark};
  box-sizing: border-box;
  transition: all 0.18s ease-in-out;

  &:hover {
    background-color: ${({ theme }) => theme.colors.primary};
  }

  &:active {
    background-color: ${({ theme }) => theme.colors.primaryHover};
  }

  &:hover > ${SpanForArrow} {
    color: inherit;
    transition: all 0.18s ease-in-out;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    padding: ${({ theme }) => theme.spacing.sm + ' ' + theme.spacing.smd};
    font-size: 1rem;
  }
`;
