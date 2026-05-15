import { RotatingWrapper } from '@/components/styled';
import { Breakpoints } from '@/consts';
import styled, { css } from 'styled-components';

export const Section = styled.div`
  position: relative;
`;

export const SectionSpacing = css`
  padding: 2.5rem 0;

  @media (min-width: ${Breakpoints.Tablet}) {
    padding: 3.125rem 0;
  }
`;

export const TestingSectionStyled = styled.div`
  position: relative;
  margin: 0 auto;
  width: fit-content;
  z-index: 1;

  ${SectionSpacing}
`;

export const AlertWrapper = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  z-index: 10;
`;

export const ControlOptionsWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;

  @media (min-width: ${Breakpoints.Tablet}) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export const RotatingButton = styled(RotatingWrapper)`
  width: 1.5rem;
  height: auto;
  grid-column: 1 / 2;
  justify-self: start;
  align-self: center;

  @media (min-width: ${Breakpoints.Tablet}) {
    grid-column: 2 / 3;
    justify-self: center;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    width: 2.25rem;
  }
`;

export const SelectLayoutWrapper = styled.div`
  grid-column: 2 / 3;
  justify-self: end;
  align-self: center;

  @media (min-width: ${Breakpoints.Tablet}) {
    grid-column: 3 / 4;
  }
`;

export const TableWrapper = styled.div`
  ${SectionSpacing}
`;

export const GridTable = styled.div.attrs({ role: 'table' })`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border: 0.0625rem solid ${({ theme }) => theme.colors.border};
  border-radius: 2rem;
  overflow: hidden;
  font-size: 0.75rem;
  line-height: 1;

  @media (min-width: ${Breakpoints.Tablet}) {
    font-size: 1rem;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    font-size: 1.25rem;
  }
`;

export const GridRow = styled.div.attrs({ role: 'row' })`
  display: contents;

  & > * {
    padding: 1.125rem 1rem;
    text-align: center;
  }

  &:nth-child(odd) > * {
    background-color: ${({ theme }) => theme.colors.surface};
  }
  &:nth-child(even) > * {
    background-color: ${({ theme }) => theme.colors.surfaceAlt3};
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    & > * {
      padding: 1.5rem 1rem;
    }
  }
`;

export const GridHeader = styled.div.attrs({ role: 'columnheader' })`
  font-weight: 700;
`;

export const GridCell = styled.div.attrs({ role: 'cell' })`
  font-weight: 500;
  color: ${({ theme }) => theme.colors.textSecondary};
`;
