import styled from 'styled-components';
import { Breakpoints } from '@/consts';
import { P } from '@/components/styled';
import { motion } from 'motion/react';

export const StyledTextField = styled.div`
  position: relative;
  padding: 1.25rem;
  margin: 1rem auto 0;
  width: fit-content;
  height: 21.75rem;
  overflow-y: hidden;
  color: ${({ theme }) => theme.colors.textPrimary};
  background-color: ${({ theme }) => theme.colors.surfaceAlt3};
  border-radius: 2rem;
  box-shadow: 0 0 1rem ${({ theme }) => theme.colors.shadow};
  box-sizing: border-box;
  scroll-behavior: smooth;

  &:before {
    content: '';
    position: absolute;
    height: 1.75rem;
    left: 0;
    right: 0;
    top: 0;
    background: linear-gradient(
      to bottom,
      ${({ theme }) => theme.colors.surfaceAlt3} 70%,
      #00000000
    );
    z-index: 1;
  }

  &:after {
    content: '';
    position: absolute;
    height: 1.75rem;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      to top,
      ${({ theme }) => theme.colors.surfaceAlt3} 70%,
      #00000000
    );
    z-index: 1;
  }

  @media (min-width: ${Breakpoints.Tablet}) {
    padding: 2rem;
    margin-top: 1.25rem;
    height: 24rem;

    &:after {
      height: 2.75rem;
    }
  }
`;

export const StyledText = styled(P)`
  display: inline-flex;
  flex-direction: column;
  font-size: 0.875rem;
  line-height: 1.5;
  font-weight: 500;
  white-space: pre;
  padding-bottom: 21.75rem;

  @media (min-width: ${Breakpoints.Tablet}) {
    letter-spacing: 0.1rem;
    word-spacing: 0.12rem;
    font-size: 1.5rem;
    padding-bottom: 24rem;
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

export const TextCursor = styled.span<{ $isBlink: boolean }>`
  position: absolute;
  left: 0;
  top: 50%;
  transform: translate(-60%, -60%);
  width: 0.0625rem;
  height: 1rem;
  border-radius: 0.3125rem;
  background-color: #000000;
  z-index: 1;
  ${({ $isBlink }) => $isBlink && 'animation: blink 1s step-end infinite;'}

  @media (min-width: ${Breakpoints.Tablet}) {
    height: 1.25rem;
    width: 0.075rem;
  }
  @media (min-width: ${Breakpoints.Desktop}) {
    height: 1.875rem;
    width: 0.1rem;
  }
`;
