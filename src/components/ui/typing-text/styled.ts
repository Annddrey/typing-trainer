import styled from 'styled-components';
import { P } from '@/components/styled';
import { Breakpoints } from '@/consts';
import { motion } from 'motion/react';

export const ExerciseTextField = styled.div`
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

export const TestTextField = styled.div`
  position: relative;
  padding: 1.25rem;
  margin: 1rem auto 0;
  width: 18.75rem;
  height: 21.75rem;
  overflow: hidden;
  color: ${({ theme }) => theme.colors.textPrimary};
  background-color: ${({ theme }) => theme.colors.surfaceAlt3};
  border-radius: 2rem;
  box-shadow: 0 0 1rem ${({ theme }) => theme.colors.shadow};
  box-sizing: border-box;
  scroll-behavior: smooth;

  @media (min-width: ${Breakpoints.Tablet}) {
    padding: 2rem;
    margin-top: 1.25rem;
    height: 24rem;
    width: 37.5rem;
  }
`;

export const StyledExerciseText = styled(P)`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  font-size: 0.75rem;
  line-height: 1.2;
  font-weight: 700;
  letter-spacing: 0.05rem;
  word-spacing: 0.1rem;
  white-space: pre;
  color: ${({ theme }) => theme.colors.textPrimary};
  font-kerning: none;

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

export const StyledTestText = styled(P)`
  font-size: 0.875rem;
  line-height: 1.5;
  font-weight: 500;
  padding-bottom: 21.75rem;
  font-kerning: none;
  white-space: normal;
  overflow-wrap: normal;
  word-break: normal;
  max-width: 100%;
  margin-left: 0.25rem;

  @media (min-width: ${Breakpoints.Tablet}) {
    letter-spacing: 0.25rem;
    word-spacing: 0.2rem;
    font-size: 1.5rem;
    padding-bottom: 24rem;
  }
`;

export const TargetSymbol = styled(motion.span)`
  position: relative;
  z-index: 0;
  display: inline-block;
  line-height: inherit;
  white-space: pre;
  vertical-align: top;
`;

export const ScrollArea = styled.div`
  height: 100%;
  overflow: hidden;
  scroll-behavior: smooth;
`;

export const StyledWord = styled.span`
  white-space: nowrap;
  overflow-wrap: anywhere;
`;

export const CompletedText = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
  min-height: 1.2em;
`;

export const RemainingText = styled.span`
  position: relative;
  min-height: 1.2em;
`;

export const ErrorHighlight = styled(motion.span)`
  display: none;
  position: absolute;
  left: -0.1875rem;
  top: 0;
  right: 0;
  bottom: 0;
  min-width: 0.5rem;
  min-height: 1.75rem;
  border-radius: 0.25rem;
  background-color: ${({ theme }) => theme.colors.error};
  z-index: -1;
`;
