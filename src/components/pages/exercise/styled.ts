import { Li, Ul } from '@/components/styled';
import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const PageWrapper = styled.div`
  position: relative;
`;

export const AlertWrapper = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  z-index: 10;
`;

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
  height: 0.25rem;
  width: 12.5rem;
  z-index: 1;

  @media (min-width: ${Breakpoints.Tablet}) {
    height: 0.375rem;
    width: 18.75rem;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    height: 0.75rem;
    width: 37.5rem;
    margin-bottom: 2.5rem;
  }
`;

export const ControlOptionsList = styled(Ul)`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 1.25rem;
  gap: 0.5rem;

  @media (min-width: ${Breakpoints.Tablet}) {
    gap: 1.25rem;
  }

  @media (min-width: ${Breakpoints.Desktop}) {
    gap: 1.875rem;
    margin-bottom: 2.5rem;
  }
`;

export const ControlOptionsListItem = styled(Li)`
  width: 1rem;
  @media (min-width: ${Breakpoints.Tablet}) {
    width: 1.5rem;
  }
  @media (min-width: ${Breakpoints.Desktop}) {
    width: 2.25rem;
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
