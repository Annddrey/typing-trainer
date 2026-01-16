import { Li, P, Ul } from '@/components/styled';
import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const StyledResult = styled.div`
  & > *:not(:nth-last-child(2)):not(:last-child) {
    margin-bottom: 2rem;
  }

  & > *:last-child {
    margin-top: 2rem;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    & > *:not(:nth-last-child(2)):not(:last-child) {
      margin-bottom: 4rem;
    }

    & > *:last-child {
      margin-top: 4rem;
    }
  }
`;

export const AchievementsList = styled(Ul)`
  display: grid;
  grid-template-columns: auto auto auto;
  column-gap: 1.25rem;

  @media (min-width: ${Breakpoints.Desktop}) {
    gap: 2.5rem;
  }
`;

export const Achievement = styled(P)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.625rem;
  color: ${({ theme }) => theme.colors.secondary};

  & > svg {
    height: 2rem;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    gap: 1.25rem;

    & > svg {
      height: 4rem;
    }
  }
`;

export const AchievementsListItem = styled(Li)<{ $isDone: boolean }>`
  & > ${Achievement} > svg {
    ${({ theme, $isDone }) =>
      $isDone
        ? `filter: none; 
        color: ${theme.colors.primary};`
        : 'filter: url(#inner-shadow);'}
  }
`;

export const AchievementText = styled.span`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const ResultList = styled(Ul)`
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.625rem;
  width: 100%;
`;

export const ResultText = styled(P)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.3125rem 0.75rem;
  border-radius: 1.25rem;
  font-size: 1rem;
  background-color: ${({ theme }) => theme.colors.secondary};

  @media (min-width: ${Breakpoints.Desktop}) {
    font-size: 1.5rem;
  }
`;

export const ButtonsWrapper = styled.div`
  display: flex;
  justify-content: space-between;
`;
