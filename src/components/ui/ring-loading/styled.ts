import styled, { keyframes } from 'styled-components';

interface ProgressRingProps {
  $progress: number;
}

const fillProgress = keyframes`
  from {
    stroke-dashoffset: 283;
  }
  to {
    stroke-dashoffset: ${({ $progress }: { $progress: number }) => 283 * (1 - $progress)};
  }
`;

export const RingLoadingWrapper = styled.span`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 12.5rem;
  height: 12.5rem;
  border-radius: 50%;
  overflow: hidden;

  & > svg {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
  }
`;

export const ProgressCircle = styled.circle<ProgressRingProps>`
  stroke-linecap: round;
  transform: rotate(90deg);
  transform-origin: 50% 50%;
  stroke: ${({ theme }) => theme.colors.primary};
  animation: ${fillProgress} 1.5s ease-in-out forwards;
  animation-iteration-count: 1;
  stroke-dashoffset: ${({ $progress }) => 283 * (1 - $progress)};
`;
