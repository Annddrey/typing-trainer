import { Li, P, Ul } from '@/components/styled';
import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const StyledResult = styled.div`
  & > *:not(:nth-last-child(2)):not(:last-child) {
    margin-bottom: 4rem;
  }

  & > *:last-child {
    margin-top: 4rem;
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
    height: 3rem;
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

  @media (min-width: ${Breakpoints.Desktop}) {
    font-size: 1rem;
  }
`;

export const ResultList = styled(Ul)`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  width: 100%;
`;

export const MessageTitle = styled.h2`
  font-size: 1.25rem;
`;
export const Message = styled.aside`
  max-width: 40rem;
`;

export const StyledP = styled(P)`
  font-weight: 500;
  margin-bottom: 1rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const ButtonsWrapper = styled.div`
  display: flex;
  justify-content: space-between;
`;
