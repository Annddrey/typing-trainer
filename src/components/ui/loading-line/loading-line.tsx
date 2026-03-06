import React from 'react';
import { BackgroundLine, ProgressLine } from './styled';
import { VisuallyHiddenText } from '@/components/styled';

function LoadingLine({
  progressPercent = 0,
  ariaLabel = 'Прогресс',
}: {
  progressPercent?: number;
  ariaLabel?: string;
}) {
  progressPercent = Math.max(0, Math.min(progressPercent, 100));
  return (
    <BackgroundLine
      role="progressbar"
      aria-valuenow={progressPercent}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-labelledby="progress-label"
    >
      <VisuallyHiddenText id="progress-label">
        {`${ariaLabel} ${progressPercent}%`}
      </VisuallyHiddenText>
      <ProgressLine $progressPercent={progressPercent} />
    </BackgroundLine>
  );
}

export default LoadingLine;
