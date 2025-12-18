import { Li, Ul } from '@/components/styled';
import { StyledArticle } from '@/components/ui/feature-card/styled';
import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const StyledSection = styled.section`
  padding: 1.875rem 0;

  @media (min-width: ${Breakpoints.Tablet}) {
    padding: 2.5rem 0;
  }
  @media (min-width: ${Breakpoints.Desktop}) {
    padding: 3.125rem 0;
  }
`;

export const SectionInner = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const TitleWrapper = styled.div`
  max-width: 22.1875rem;
  margin-bottom: ${({ theme }) => theme.spacing.md};

  @media (min-width: ${Breakpoints.Tablet}) {
    margin-bottom: ${({ theme }) => theme.spacing.lg};
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    max-width: 37.5rem;
    margin-bottom: ${({ theme }) => theme.spacing.xl};
  }
`;

export const StyledUl = styled(Ul)`
  display: grid;
  grid-template-columns: 1fr;
  row-gap: ${({ theme }) => theme.spacing.md};
  width: 100%;

  @media (min-width: ${Breakpoints.Tablet}) {
    grid-template-columns: 1fr 1fr;
    gap: 20px;
  }
  @media (min-width: ${Breakpoints.Tablet}) {
    gap: 36px;
  }
`;

export const StyledLi = styled(Li)`
  display: flex;
  flex-direction: column;

  & > ${StyledArticle} {
    flex: 1;
  }
`;

export const ButtonWrapper = styled.div`
  margin-top: ${({ theme }) => theme.spacing.md};

  @media (min-width: ${Breakpoints.Tablet}) {
    margin-top: ${({ theme }) => theme.spacing.lg};
  }
  @media (min-width: ${Breakpoints.Desktop}) {
    margin-top: ${({ theme }) => theme.spacing.xl};
  }
`;
