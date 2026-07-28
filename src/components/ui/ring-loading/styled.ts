import styled from 'styled-components';

export const RingLoadingWrapper = styled.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: max(1.75rem, 12%);
  min-width: 12.5rem;
  min-height: 12.5rem;
  aspect-ratio: 1 / 1;
  border-radius: 50%;
  overflow: hidden;

  & > svg {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    pointer-events: none;
  }
`;

export const ProgressCircle = styled.circle<{ $progress: number }>`
  stroke-linecap: round;
  transform: rotate(90deg);
  transform-origin: 50% 50%;
  stroke: ${({ theme }) => theme.colors.primary};
  transition: stroke-dashoffset 1.5s ease;
  stroke-dashoffset: ${({ $progress }) => 283 * (1 - $progress)};
`;
