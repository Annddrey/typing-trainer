import styled, { keyframes } from 'styled-components';
import { P } from '@/components/styled';
import { Breakpoints } from '@/consts';
import { motion } from 'motion/react';

export const blink = keyframes``;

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
  letter-spacing: 0.05rem;
  word-spacing: 0.1rem;
  color: ${({ theme }) => theme.colors.textPrimary};

  @media (min-width: ${Breakpoints.Tablet}) {
    font-size: 1.25rem;
    line-height: 1.5;
    letter-spacing: 0.1rem;
    word-spacing: 0.12rem;
  }
  @media (min-width: ${Breakpoints.Desktop}) {
    font-size: 2.25rem;
    letter-spacing: 0.15rem;
    word-spacing: 0.15rem;
  }
`;

export const CompletedText = styled.span`
  position: relative;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const UnfulfilledFirstSymbol = styled(motion.span)`
  position: relative;
  color: #ffffff;
  z-index: 0;
`;

export const ErrorHighlight = styled(motion.span)`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: ${({ theme }) => theme.colors.error}; // Цвет из темы
  z-index: -1; // Отправляем фон назад
`;

export const UnfulfilledText = styled.span`
  position: relative;
  &::first-letter {
    color: #ffffff;
  }
`;

export const TextCursor = styled.span<{ $isBlink: boolean }>`
  position: absolute;
  left: 100%;
  top: 50%;
  transform: translate(-60%, -60%);
  width: 0.0625rem;
  height: 1rem;
  border-radius: 0.3125rem;
  background-color: #000000;
  ${({ $isBlink }) => $isBlink && 'animation: blink 1s step-end infinite;'}

  @media (min-width: ${Breakpoints.Tablet}) {
    height: 1.25rem;
    width: 0.075rem;
  }
  @media (min-width: ${Breakpoints.Desktop}) {
    height: 2.25rem;
    width: 0.1rem;
  }
`;
