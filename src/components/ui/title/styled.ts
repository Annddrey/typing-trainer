import styled from 'styled-components';
import { TitleSize } from './title';
import { Breakpoints } from '@/consts';

interface StyledTypeProps {
  size: TitleSize;
}

export const StyledTitle = styled.h1<StyledTypeProps>`
  font-size: ${({ theme, size }) =>
    theme.typography.titleSizes[size ?? 'medium']};
  line-height: 1;
  text-align: center;
  color: ${({ theme }) => theme.colors.textPrimary};
  margin: 0;

  @media (min-width: ${Breakpoints.Tablet}) {
    font-size: ${({ theme, size }) =>
      `calc(${theme.typography.titleSizes[size ?? 'medium']} * ${theme.typography.titleMultipliers.tablet})`};
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    font-size: ${({ theme, size }) =>
      `calc(${theme.typography.titleSizes[size ?? 'medium']} * ${theme.typography.titleMultipliers.desktop})`};
  }
`;
