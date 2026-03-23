import { Breakpoints } from '@/consts';
import { motion } from 'motion/react';
import styled from 'styled-components';

const TextCursor = styled(motion.span)<{ $isBlink: boolean }>`
  position: absolute;
  display: block;
  top: 0;
  bottom: 0;
  width: 0.1875rem;
  margin-left: -0.125rem;
  margin-top: auto;
  margin-bottom: auto;
  height: 1rem;
  background-color: ${({ theme }) => theme.colors.primary};
  border-radius: 0.125rem;
  ${({ $isBlink }) => $isBlink && 'animation: blink 1s step-end infinite;'}

  @media (min-width: ${Breakpoints.Tablet}) {
    height: 1.125rem;
  }
  @media (min-width: ${Breakpoints.Desktop}) {
    height: 1.75rem;
  }
`;

export default TextCursor;
