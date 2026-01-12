import styled from 'styled-components';
import { Breakpoints } from '@/consts';

export const BackgroundLine = styled.div`
  position: relative;
  height: 0.25rem;
  width: 12.5rem;
  border-radius: 0.375rem;
  background-color: ${({ theme }) => theme.colors.secondary};
  overflow: hidden;

  @media (min-width: ${Breakpoints.Tablet}) {
    height: 0.375rem;
    width: 18.75rem;
  }
  @media (min-width: ${Breakpoints.Desktop}) {
    height: 0.75rem;
    width: 37.5rem;
  }
`;

export const ProgressLine = styled.div<{ $progressPercent: number }>`
  position: absolute;
  left: 0;
  height: 100%;
  width: 100%;
  transform: scaleX(${({ $progressPercent }) => $progressPercent / 100});
  transform-origin: left;
  border-radius: 0.375rem;
  background-color: ${({ theme }) => theme.colors.primary};
  transition: transform 0.25s ease-in;
`;
