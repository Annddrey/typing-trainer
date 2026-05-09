import Card from '@/components/ui/card/card';
import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const StyledCard = styled(Card)`
  min-height: 10rem;
`;

export const GridTable = styled.div.attrs({ role: 'table' })`
  display: grid;
  grid-template-columns: 1fr 4.8125rem 4.8125rem;
  gap: 2.75rem 1rem;
  align-items: center;
  width: 100%;
  line-height: 1;
  box-sizing: border-box;

  @media (min-width: ${Breakpoints.Tablet}) {
    grid-template-columns: 1fr 6.625rem 6.625rem;
  }
`;

export const GridRow = styled.div.attrs({ role: 'row' })`
  display: contents;
`;

export const GridHeader = styled.div.attrs({ role: 'columnheader' })`
  font-size: 0.75rem;
  align-self: end;
  text-align: center;
  font-weight: 500;

  &:first-child {
    text-align: start;
  }

  @media (min-width: ${Breakpoints.Tablet}) {
    font-size: 1rem;
  }
`;

export const GridCell = styled.div.attrs({ role: 'cell' })`
  font-size: 0.75rem;
  text-align: center;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.textSecondary};

  &:first-child {
    text-align: start;
  }

  @media (min-width: ${Breakpoints.Tablet}) {
    font-size: 1rem;
  }
`;

export const IndicatorWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
`;

export const IconWrapper = styled.div`
  width: 1.75rem;
  height: 1.75rem;
  color: ${({ theme }) => theme.colors.primary};

  & > svg {
    line-height: 1;
    height: 100%;
    width: auto;
  }
`;

export const IndicatorText = styled.span`
  font-size: inherit;
`;
