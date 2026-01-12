import { P } from '@/components/styled';
import { Breakpoints } from '@/consts';
import styled from 'styled-components';

export const StyledExerciseText = styled.div`
  padding: 0.1875rem 0.625rem;
  border-radius: 0.9375rem;
  box-shadow: 0 0 12px #0000001a;
  background-color: ${({ theme }) => theme.colors.surface};

  @media (min-width: ${Breakpoints.Tablet}) {
    padding: 0.5rem 1rem;
    border-radius: 1.4375rem;
  }
  @media (min-width: ${Breakpoints.Desktop}) {
    padding: 0.875rem 1.875rem;
    border-radius: 2.5625rem;
  }
`;

export const Text = styled(P)`
  width: 100%;
  margin: auto 0;
  text-align: center;
  font-size: 0.875rem;
  line-height: 1.5rem;
  font-weight: 700;
  letter-spacing: 5%;
  word-spacing: 15%;
  color: ${({ theme }) => theme.colors.textPrimary};

  @media (min-width: ${Breakpoints.Tablet}) {
    font-size: 1.25rem;
    line-height: 1.5;
  }
  @media (min-width: ${Breakpoints.Desktop}) {
    font-size: 2.25rem;
  }
`;

export const CompletedText = styled.span`
  position: relative;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const UnfulfilledText = styled.span``;

export const TextCursor = styled.span`
  position: absolute;
  left: 100%;
  top: 50%;
  transform: translateY(-50%);
  width: 0.0625rem;
  height: 1.25rem;
  border-radius: 0.3125rem;
  background-color: #000000;

  @media (min-width: ${Breakpoints.Tablet}) {
    height: 1.75rem;
    width: 0.125rem;
  }
  @media (min-width: ${Breakpoints.Desktop}) {
    height: 3.125rem;
  }
`;
