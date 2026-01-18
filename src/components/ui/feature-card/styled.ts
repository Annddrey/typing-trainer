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
    padding: 2.25rem;
    border-radius: 1.5rem;
    border: none;
    background-color: ${({ theme }) => theme.colors.surface};
    box-shadow: -0.15rem 0.15rem 0.375rem ${({ theme }) => theme.colors.shadow};
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    padding: 3.125rem;
    border-radius: 2.5rem;
  }
`;

export const StyledImg = styled.img`
  margin-bottom: 0.625rem;
  width: 2.8125rem;
  height: auto;
  font-size: 0.5rem;

  @media (min-width: ${Breakpoints.Tablet}) {
    margin-bottom: 1rem;
    width: 3.4375rem;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    width: 4rem;
    margin-bottom: 1.375rem;
  }
`;

export const TitleWrapper = styled.div`
  & > * {
    text-align: start;
  }
`;

export const Description = styled(P)`
  margin-top: 0.625rem;
  text-align: center;
  line-height: 1.21;

  @media (min-width: ${Breakpoints.Tablet}) {
    margin-top: 1rem;
    text-align: start;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    font-size: 1.375rem;
    text-align: start;
    margin-top: 1.375rem;
  }
`;
