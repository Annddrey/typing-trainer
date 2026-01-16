import React from 'react';
import { BackgroundLine, ProgressLine } from './styled';
import { VisuallyHiddenText } from '@/components/styled';

function LoadingLine({ progressPercent = 0 }: { progressPercent?: number }) {
  progressPercent = Math.max(0, Math.min(progressPercent, 100));
  const progress = Math.round(progressPercent);
  return (
    <BackgroundLine
      role="progressbar"
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-labelledby="progress-label"
    >
      <VisuallyHiddenText id="progress-label">
        Прогресс выполнения: {progress}%
      </VisuallyHiddenText>
      <ProgressLine $progressPercent={progressPercent} />
    </BackgroundLine>
  );
}

export default LoadingLine;
