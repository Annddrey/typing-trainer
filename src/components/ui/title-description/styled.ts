import { P } from '@/components/styled';
import { Breakpoints } from '@/consts';
import styled, { DefaultTheme } from 'styled-components';

export const StyledDescription = styled(P)<{
  $size: keyof DefaultTheme['typography']['titleSizes'];
}>`
  font-size: ${({ theme, $size }) =>
    `calc(${theme.typography.titleSizes[$size]} * ${theme.typography.titleMultipliers.mobile})`};
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.04em;
  color: ${({ theme }) => theme.colors.textSecondary};

  @media (min-width: ${Breakpoints.Tablet}) {
    font-size: ${({ theme, $size }) =>
      `calc(${theme.typography.titleSizes[$size]} * ${theme.typography.titleMultipliers.tablet})`};
    max-width: 49rem;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    font-size: ${({ theme, $size }) => theme.typography.titleSizes[$size]};
    grid-column: 2 / 3;
    grid-row: 2 / 3;
  }
`;
