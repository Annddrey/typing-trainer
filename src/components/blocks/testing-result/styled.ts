import styled from 'styled-components';
import { Ul } from '@/components/styled';
import { Breakpoints } from '@/consts';

export const StyledResult = styled.div`
  display: flex;
  flex-direction: column;
  & > *:not(:nth-last-child(2)):not(:last-child) {
    margin-bottom: 3.125rem;
  }

  & > *:last-child {
    margin-top: 3.125rem;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    & > *:not(:nth-last-child(2)):not(:last-child) {
      margin-bottom: 6.25rem;
    }

    & > *:last-child {
      margin-top: 6.25rem;
    }
  }
`;

export const TestingResultTitle = styled.h2`
  margin: 0 auto;
  font-size: 1.25rem;
  line-height: 1;
  color: ${({ theme }) => theme.colors.textSecondary};

  @media (min-width: ${Breakpoints.Desktop}) {
    font-size: 1.5rem;
  }
`;

export const ResultList = styled(Ul)`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1.5rem;
  min-width: 14rem;

  @media (min-width: ${Breakpoints.Desktop}) {
    min-width: 21rem;
  }
`;

export const CloseButtonWrapper = styled.div`
  margin: 0 auto;
`;
