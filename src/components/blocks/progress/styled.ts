import { P } from '@/components/styled';
import { StyledTitle } from '@/components/ui/title/styled';
import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const SectionInner = styled.div`
  @media (min-width: ${Breakpoints.Tablet}) {
    display: grid;
    grid-template-columns: 1fr 1fr;
    column-gap: ${({ theme }) => theme.spacing.sm};
    row-gap: ${({ theme }) => theme.spacing.smd};
  }
  @media (min-width: ${Breakpoints.Desktop}) {
    column-gap: ${({ theme }) => theme.spacing.xl};
  }
`;

export const TitleWrapper = styled.div`
  max-width: 21.875rem;
  margin-bottom: ${({ theme }) => theme.spacing.sm};

  & > ${StyledTitle} {
    text-align: start;
  }

  @media (min-width: ${Breakpoints.Tablet}) {
    grid-column: 1 / 2;
    grid-row: 1 / 2;
    max-width: 33.75rem;
    margin-bottom: 0;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    max-width: 51.25rem;
  }
`;

export const Description = styled(P)`
  margin-bottom: ${({ theme }) => theme.spacing.sm};

  @media (min-width: ${Breakpoints.Tablet}) {
    grid-column: 1 / 2;
    grid-row: 2 / 3;
    font-size: ${({ theme }) => theme.typography.fontSizes.sm};
    margin-bottom: 0;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    font-size: ${({ theme }) => theme.typography.fontSizes.md};
  }
`;

export const StyledImg = styled.img`
  width: 300px;
  height: auto;
  margin: auto 0 auto auto;

  @media (min-width: ${Breakpoints.Tablet}) {
    width: 306px;
    grid-column: 2 / 3;
    grid-row: 1 / 4;
  }
  @media (min-width: ${Breakpoints.Desktop}) {
    width: 555px;
    grid-column: 2 / 3;
    grid-row: 1 / 4;
  }
`;

export const ButtonWrapper = styled.div`
  margin-top: ${({ theme }) => theme.spacing.sm};

  @media (min-width: ${Breakpoints.Tablet}) {
    margin-top: auto;
  }
`;
