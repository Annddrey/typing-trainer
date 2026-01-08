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
    align-items: start;
    padding: ${({ theme }) => theme.spacing.smd};
    border-radius: 1.5rem;
    border: none;
    background-color: ${({ theme }) => theme.colors.surface};
    box-shadow: -0.15rem 0.15rem 0.375rem ${({ theme }) => theme.colors.shadow};
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    padding: ${({ theme }) => theme.spacing.xl};
    border-radius: 2.5rem;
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
