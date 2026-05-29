import styled from 'styled-components';
import { Breakpoints } from '@/consts';
import { DefaultLink, Li, Ul } from '@/components/styled';
import Title from '@/components/ui/title/title';
import Card from '@/components/ui/card/card';

export const StyledCard = styled(Card)`
  min-height: 11rem;
`;

export const CardTitle = styled(Title)`
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const ProgramProgressCardInner = styled.div`
  display: flex;
  flex-direction: column;
  align-items: start;
  gap: 1.75rem;

  @media (min-width: ${Breakpoints.Tablet}) {
    gap: 2.5rem;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    gap: 3rem;
  }
`;

export const LayoutList = styled(Ul)`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  width: 100%;

  @media (min-width: ${Breakpoints.Tablet}) {
    gap: 1.5rem;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    gap: 1.75rem;
  }
`;

export const LayoutListItem = styled(Li)`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const LayoutName = styled(DefaultLink)`
  font-size: 0.875rem;
  line-height: 1.3;
  margin-right: 0.5rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.textSecondary};
  text-decoration: underline;
  transition: color 0.15s ease-out;

  &:hover {
    color: ${({ theme }) => theme.colors.primaryHover};
  }

  &:active {
    color: ${({ theme }) => theme.colors.primaryLight};
  }

  @media (min-width: ${Breakpoints.Tablet}) {
    font-size: 1rem;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    font-size: 1.125rem;
  }
`;

export const ProgressBarWrapper = styled.div`
  position: relative;
  height: 1rem;
  width: 70%;
  min-width: 30%;

  @media (min-width: ${Breakpoints.Tablet}) {
    height: 2rem;
    width: 30rem;
    width: 70%;
  }
`;

export const PercentText = styled.span`
  position: absolute;
  right: 0.375rem;
  bottom: 50%;
  font-size: 0.625rem;
  line-height: 1;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textPrimaryDarkBg};
  transform: translateY(50%);

  @media (min-width: ${Breakpoints.Tablet}) {
    right: 0.625rem;
    font-size: 1rem;
  }
`;
