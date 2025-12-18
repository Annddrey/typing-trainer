import { P } from '@/components/styled';
import { StyledTitle } from '@/components/ui/title/styled';
import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const SectionInner = styled.div`
  display: flex;
  flex-direction: column;
  align-items: start;

  @media (min-width: ${Breakpoints.Tablet}) {
    align-items: center;
  }
`;
export const TitleWrapper = styled.div`
  max-width: 21.875rem;
  margin-bottom: ${({ theme }) => theme.spacing.sm};

  & > ${StyledTitle} {
    text-align: start;
  }

  @media (min-width: ${Breakpoints.Tablet}) {
    max-width: 33.75rem;
    margin-bottom: ${({ theme }) => theme.spacing.smd};

    & > ${StyledTitle} {
      text-align: center;
    }
  }
  @media (min-width: ${Breakpoints.Desktop}) {
    max-width: 51.25rem;
  }
`;
export const Description = styled(P)`
  @media (min-width: ${Breakpoints.Tablet}) {
    max-width: 38.75rem;
    font-size: ${({ theme }) => theme.typography.fontSizes.sm};
    text-align: center;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    max-width: 46.875rem;
    font-size: ${({ theme }) => theme.typography.fontSizes.md};
  }
`;

export const ButtonWrapper = styled.div`
  margin-top: ${({ theme }) => theme.spacing.sm};

  @media (min-width: ${Breakpoints.Tablet}) {
    margin-top: ${({ theme }) => theme.spacing.smd};
  }
`;
