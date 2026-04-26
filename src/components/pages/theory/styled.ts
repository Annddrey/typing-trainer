import styled from 'styled-components';
import { Li, P, Ul } from '@/components/styled';
import { Breakpoints } from '@/consts';

export const StyledHeader = styled.header`
  padding: 5rem 0 2.5rem;
`;

export const TitleWrapper = styled.div`
  margin-bottom: 1.5rem;
`;

export const StyledSection = styled.section`
  padding: 2.5rem 0;
  max-width: 55rem;
  letter-spacing: normal;
`;

export const SubtitleWrapper = styled.div`
  padding-bottom: 1rem;
  margin-bottom: 1.5rem;
  border-bottom: 0.0625rem solid ${({ theme }) => theme.colors.border};

  & > h2,
  & > h3,
  & > h4 {
    letter-spacing: normal;
  }
`;

export const Description = styled(P)`
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 1.25rem;
`;

export const Text = styled(P)`
  margin-bottom: 1.25rem;
`;

export const StyledUl = styled(Ul)`
  line-height: 1.5;
  margin-left: 0.5rem;

  & > li {
    position: relative;
    padding-left: 1.25rem;
  }

  & > li::after {
    content: '';
    position: absolute;
    left: 0;
    top: 0.5rem;
    width: 0.5rem;
    height: 0.5rem;
    background-color: ${({ theme }) => theme.colors.primary};
    border-radius: 50%;
  }
`;

export const StyledLi = styled(Li)`
  margin-bottom: 0.75rem;
`;

export const KeyBoardShowCase = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.25rem;
  margin: 3rem 0;
  flex-wrap: wrap;

  @media (min-width: ${Breakpoints.Tablet}) {
    gap: 0.625rem;
  }
`;

export const Key = styled.div`
  width: 2rem;
  height: 2rem;
  background-color: ${({ theme }) => theme.colors.surface};
  border: 0.125rem solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: 0.75rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #2c3e50;
  position: relative;

  @media (min-width: ${Breakpoints.Tablet}) {
    width: 4rem;
    height: 4rem;
    border-radius: 1.125rem;
  }
`;

export const EngKeySimbol = styled.span`
  font-size: 0.75rem;
  font-weight: 700;
  line-height: 1;

  @media (min-width: ${Breakpoints.Tablet}) {
    font-size: 1.4rem;
  }
`;

export const RusKeySimbol = styled.span`
  font-size: 0.5rem;
  color: #7f8c8d;
  margin-top: 0.0625rem;

  @media (min-width: ${Breakpoints.Tablet}) {
    font-size: 0.85rem;
    margin-top: 0.125rem;
  }
`;

export const KeyBump = styled(Key)`
  border-color: ${({ theme }) => theme.colors.primary};
  background-color: ${({ theme }) => theme.colors.primaryLight};

  &::after {
    content: '';
    position: absolute;
    bottom: 0.1875rem;
    width: 1rem;
    height: 0.125rem;
    background-color: ${({ theme }) => theme.colors.primary};
    border-radius: 0.125rem;
  }

  @media (min-width: ${Breakpoints.Tablet}) {
    &::after {
      width: 1.5rem;
      height: 0.25rem;
      bottom: 0.375rem;
    }
  }
`;

export const ImportantBox = styled.div`
  background-color: ${({ theme }) => theme.colors.surface};
  border-left: 0.375rem solid ${({ theme }) => theme.colors.error};
  padding: 1.25rem;
  margin: 3rem 0;
  border-bottom-right-radius: 1.25rem;
  border-top-right-radius: 1.25rem;

  & p {
    margin: 0;
  }
`;

export const CtaSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 3.125rem;
  margin-bottom: 2rem;
  text-align: center;
`;
