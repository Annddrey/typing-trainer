import { useEffect, useRef, useState } from 'react';
import { StyledTimer } from './styled';

interface TimerProps {
  timerText?: string;
  timeSec: number;
  onComplete?: () => void;
}

function Timer({ timerText, timeSec, onComplete }: TimerProps) {
  const [secondsLeft, setSecondsLeft] = useState(timeSec);
  const intervalRef = useRef<ReturnType<typeof setInterval>>(undefined);

  const formatTimer = (totalSeconds: number) => {
    const min = Math.floor(totalSeconds / 60);
    const sec = totalSeconds % 60;

    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    if (secondsLeft <= 0) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = undefined;
      }

      onComplete?.();
      return;
    }

    if (intervalRef.current === undefined) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = undefined;
      }
    };
  }, [secondsLeft, onComplete]);

  return (
    <StyledTimer>
      <span>{timerText}</span>
      <span>{formatTimer(secondsLeft)}</span>
    </StyledTimer>
  );
}

export default Timer;
