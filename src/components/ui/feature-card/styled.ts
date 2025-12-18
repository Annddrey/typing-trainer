import styled from 'styled-components';
import { P } from '@/components/styled';
import { Breakpoints } from '@/consts';

export const StyledArticle = styled.article`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-bottom: ${({ theme }) => theme.spacing.md};
  border-bottom: 0.0625rem solid ${({ theme }) => theme.colors.borderStrong};

  @media (min-width: ${Breakpoints.Tablet}) {
    padding: ${({ theme }) => theme.spacing.smd};
    align-items: start;
    border: none;
    border-radius: 1.52rem;
    background-color: ${({ theme }) => theme.colors.surface};
    box-shadow: -0.125rem 0.125rem 0.25rem ${({ theme }) => theme.colors.border};
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    padding: ${({ theme }) => theme.spacing.xl};
  }
`;

export const StyledImg = styled.img`
  margin-bottom: ${({ theme }) => theme.spacing.xsm};
  width: 2.8125rem;
  height: auto;
  font-size: 0.5rem;

  @media (min-width: ${Breakpoints.Tablet}) {
    width: 3.4375rem;
  }
  @media (min-width: ${Breakpoints.Desktop}) {
    width: 4rem;
    margin-bottom: ${({ theme }) => theme.spacing.md};
  }
`;

export const TitleWrapper = styled.div`
  & > * {
    text-align: start;
  }
`;

export const Description = styled(P)`
  margin-top: ${({ theme }) => theme.spacing.xsm};
  text-align: center;

  @media (min-width: ${Breakpoints.Tablet}) {
    text-align: start;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    font-size: ${({ theme }) => theme.typography.fontSizes.md};
    text-align: start;
  }
`;
