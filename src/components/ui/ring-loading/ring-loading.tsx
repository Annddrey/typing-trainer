import React from 'react';
import { ProgressCircle, RingLoadingWrapper } from './styled';

interface RingLoadingProps {
  progress: number;
  children?: React.ReactNode;
}

function RingLoading({ progress = 0.01, children }: RingLoadingProps) {
  if (process.env.NODE_ENV !== 'production') {
    if (progress < 0 || progress > 1) {
      console.warn(
        `Loading: progress value ${progress} should be between 0 and 1`
      );
      progress = 0;
    }
  }

  return (
    <RingLoadingWrapper>
      <svg viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="#e0e0e0"
          strokeWidth="10"
        />
        <ProgressCircle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="#3c82f5"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray="283"
          $progress={progress}
        />
      </svg>
      {children}
    </RingLoadingWrapper>
  );
}

export default RingLoading;
