import styled from 'styled-components';
import { Breakpoints } from '@/consts';
import { DefaultLink } from '@/components/styled';

export const StyledButton = styled(DefaultLink)`
  ${(props) => props.theme.mixsins.flexCenter}
  min-width: 6.875rem;
  max-width: 18.75rem;
  min-height: 2.125rem;
  width: fit-content;
  border-radius: 1.5625rem;
  font-weight: 700;
  line-height: 1;
  padding: ${(props) => props.theme.spacing.xsm}
    ${(props) => props.theme.spacing.sm};
  color: ${(props) => props.theme.colors.textButtonDark};
  background-color: ${(props) => props.theme.colors.buttonDark};
  box-sizing: border-box;

  &:hover {
    background-color: ${(props) => props.theme.colors.primary};
  }

  &:active {
    background-color: ${(props) => props.theme.colors.primaryHover};
  }

  &:hover > span {
    color: inherit;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    padding: ${(props) => props.theme.spacing.sm}
      ${(props) => props.theme.spacing.smd};
    font-size: 1rem;
  }
`;

export const SpanForArrow = styled.span`
  display: flex;
  width: 1rem;
  height 0.5rem;
  margin-left: 1rem;
  color: ${(props) => props.theme.colors.primary};

  @media (min-width: 1440px) {
    width: 1.25rem;
    height: 0.625rem;
    margin-left: 1.125rem;
  }
`;
