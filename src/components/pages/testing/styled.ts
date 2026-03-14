import { RotatingWrapper } from '@/components/styled';
import { Breakpoints } from '@/consts';
import styled, { css } from 'styled-components';

export const SectionSpacing = css`
  padding: 2.5rem 0;

  @media (min-width: ${Breakpoints.Tablet}) {
    padding: 3.125rem 0;
  }
`;

export const TestingSection = styled.div`
  margin: 0 auto;
  width: 18.75rem;

  ${SectionSpacing}

  @media (min-width: ${Breakpoints.Tablet}) {
    width: 43rem;
  }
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

export const TextField = styled.p`
  position: relative;
  display: block;
  padding: 1.25rem;
  margin: 1rem auto 0;
  width: 18.75rem;
  height: 21.75rem;
  overflow: hidden;
  font-size: 1rem;
  line-height: 1.5;
  font-weight: 500;
  letter-spacing: 0.25rem;
  word-spacing: 0.2rem;
  color: ${({ theme }) => theme.colors.textPrimary};
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: 2rem;
  box-shadow: 0 0 1rem ${({ theme }) => theme.colors.shadow};
  box-sizing: border-box;

  &:after {
    content: '';
    position: absolute;
    height: 1.75rem;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      to top,
      ${({ theme }) => theme.colors.surface} 70%,
      #00000000
    );
    z-index: 1;
  }

  @media (min-width: ${Breakpoints.Tablet}) {
    padding: 2rem;
    margin-top: 1.25rem;
    font-size: 1.5rem;
    width: 43rem;
    height: 24rem;

    &:after {
      height: 2.75rem;
    }
  }
`;

export const TableWrapper = styled.div`
  ${SectionSpacing}
`;

export const GridTable = styled.div.attrs({ role: 'table' })`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border: 0.125rem solid ${({ theme }) => theme.colors.border};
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

  & > *:not(:last-child) {
    border-right: 0.0625rem solid ${({ theme }) => theme.colors.border};
  }

  &:nth-child(odd) > * {
    background-color: ${({ theme }) => theme.colors.bg};
  }
  &:nth-child(even) > * {
    background-color: ${({ theme }) => theme.colors.surface};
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
  color: ${({ theme }) => theme.colors.primary};
`;
