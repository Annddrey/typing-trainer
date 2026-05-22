import { Breakpoints } from '@/consts';
import { motion } from 'motion/react';
import styled from 'styled-components';

const TextCursor = styled(motion.span)<{ $isBlink: boolean }>`
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  display: inline-block;
  width: 0.125rem;
  margin-left: -0.14em;
  background-color: ${({ theme }) => theme.colors.primary};
  border-radius: 0.25rem;
  ${({ $isBlink }) => $isBlink && 'animation: blink 1s step-end infinite;'}
  height: 100%;

  @media (min-width: ${Breakpoints.Tablet}) {
    width: 0.1875rem;
  }
`;

export default TextCursor;
