import styled from 'styled-components';
import { P } from '@/components/styled';
import { Breakpoints } from '@/consts';
import { motion } from 'motion/react';

export const StyledExerciseText = styled.div`
  padding: 0.1875rem 0.625rem;
  border-radius: 0.9375rem;
  box-shadow: 0 0 12px #0000001a;
  background-color: ${({ theme }) => theme.colors.surfaceAlt3};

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
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.05rem;
  word-spacing: 0.1rem;
  color: ${({ theme }) => theme.colors.textPrimary};
  white-space: pre-wrap;

  @media (min-width: ${Breakpoints.Tablet}) {
    font-size: 1rem;
    letter-spacing: 0.1rem;
    word-spacing: 0.12rem;
  }
  @media (min-width: ${Breakpoints.Desktop}) {
    font-size: 1.5rem;
    letter-spacing: 0.25rem;
    word-spacing: 0.2rem;
  }
`;

export const CompletedText = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const TargetSymbol = styled(motion.span)`
  position: relative;
  z-index: 0;
  display: inline-block;
  line-height: inherit;
  white-space: pre;
  vertical-align: top;
`;

export const ErrorHighlight = styled(motion.span)`
  display: none;
  position: absolute;
  left: -0.25rem;
  top: 0;
  right: 0;
  bottom: 0;
  border-radius: 0.25rem;
  background-color: ${({ theme }) => theme.colors.error};
  z-index: -1;
`;
