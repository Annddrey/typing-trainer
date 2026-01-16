import { Li, Ul } from '@/components/styled';
import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const SectionInner = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2.1875rem 0;

  @media (min-width: ${Breakpoints.Tablet}) {
    padding: 2.8125rem 0;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    padding: 5rem 0;
  }
`;

export const LoadingLineWrapper = styled.div`
  margin-bottom: 20px;

  @media (min-width: ${Breakpoints.Desktop}) {
    margin-bottom: 2.5rem;
  }
`;

export const ControlOptionsList = styled(Ul)`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 1.25rem;
  gap: 0.25rem;

  @media (min-width: ${Breakpoints.Tablet}) {
    gap: 0.75rem;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    gap: 1.375rem;
    margin-bottom: 2.5rem;
  }
`;

export const ControlOptionsListItem = styled(Li)`
  width: 1.5rem;

  @media (min-width: ${Breakpoints.Tablet}) {
    width: 1.75rem;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    width: 2.75rem;
  }
`;

export const RotatingWrapper = styled.div`
  transition: transform 0.15s ease-out;

  &:hover {
    transform: rotate(-90deg);
  }
`;

export const ExerciseTextWrapper = styled.div`
  width: 100%;
`;

export const KeyboardWrapper = styled.div`
  margin-top: 1.25rem;

  @media (min-width: ${Breakpoints.Desktop}) {
    margin-top: 2.5rem;
  }
`;
