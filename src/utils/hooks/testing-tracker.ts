import { useCallback, useEffect, useRef, useState } from 'react';
import { setDelayedState, setTimedState } from '@/utils/helpers';

interface TestingTrackerProps {
  strings: string[];
  timeMs: number;
  layoutId: number;
  onTypo?: () => void;
  onComplete?: (_result: TestResult) => void;
}

function useTestingTracker({
  strings,
  timeMs,
  layoutId,
  onTypo,
  onComplete,
}: TestingTrackerProps) {
  const [targetSymbolCoordinates, setTargetSymbolCoordinates] = useState([
    0, 0,
  ]);
  const [accuracy, setAccuracy] = useState(0);
  const [cpm, setCpm] = useState(0);
  const [isTimeOut, setIsTimeOut] = useState(false);
  const [isPressedKey, setIsPressedKey] = useState(false);
  const typingTimerRef = useRef<ReturnType<typeof setTimeout>>(null);
  const pressKeyTimerRef = useRef<ReturnType<typeof setTimeout>>(null);
  const numberTyposRef = useRef(0);

  useEffect(() => {
    setTargetSymbolCoordinates([0, 0]);
    setAccuracy(0);
    setIsTimeOut(false);
    setIsPressedKey(false);

    if (pressKeyTimerRef.current) {
      clearTimeout(pressKeyTimerRef.current);
      pressKeyTimerRef.current = null;
    }
  }, [strings]);

  const statesRef = useRef({
    targetSymbolCoordinates,
    accuracy,
    isTimeOut,
    isPressedKey,
  });

  useEffect(() => {
    statesRef.current = {
      targetSymbolCoordinates,
      accuracy,
      isTimeOut,
      isPressedKey,
    };
  });

  useEffect(() => {
    const currentStates = statesRef.current;
    const [strIndex, symbolIndex] = currentStates.targetSymbolCoordinates;

    let typedCount = 0;
    for (const [i, str] of strings.entries()) {
      if (i < strIndex) typedCount += str.length;
      else if (i === strIndex) {
        typedCount += symbolIndex;
        break;
      }
    }

    let accuracy = 0;
    if (typedCount !== 0)
      accuracy = (typedCount / (typedCount + numberTyposRef.current)) * 100;
    setAccuracy(Math.round(accuracy * 100) / 100);

    const minutes = timeMs / 60000;
    const cpm = typedCount / minutes;
    setCpm(cpm);

    if (isTimeOut) {
      if (onComplete) onComplete({ layoutId, accuracy, cpm });
    }
  }, [isTimeOut, onComplete, strings, timeMs, layoutId]);

  const handleKeydown = useCallback(
    (evt: KeyboardEvent) => {
      const pressedKey = evt.key;
      const currentStates = statesRef.current;
      const [strIndex, symbolIndex] = currentStates.targetSymbolCoordinates;
      const currentStr = strings[strIndex];

      if (pressedKey === ' ') evt.preventDefault();

      if (evt.ctrlKey || evt.altKey || evt.metaKey) return;
      if (pressedKey.length !== 1 && pressedKey !== 'Enter') return;

      const isCorrectKey =
        pressedKey === currentStr[symbolIndex] ||
        (pressedKey === 'Enter' && currentStr[symbolIndex] === '\n');

      if (isCorrectKey) {
        if (strIndex === 0 && symbolIndex === 0) {
          typingTimerRef.current = setDelayedState<boolean>(
            setIsTimeOut,
            true,
            timeMs,
            typingTimerRef.current
          );
        }

        pressKeyTimerRef.current = setTimedState(
          setIsPressedKey,
          true,
          500,
          pressKeyTimerRef.current
        );

        if (!currentStates.isTimeOut) {
          const nextSymbolIndex = symbolIndex + 1;

          if (nextSymbolIndex < currentStr.length) {
            setTargetSymbolCoordinates((prev) => [prev[0], nextSymbolIndex]);
          } else if (strIndex + 1 < strings.length) {
            setTargetSymbolCoordinates([strIndex + 1, 0]);
          }
        }
      } else if (!(strIndex === 0 && symbolIndex === 0)) {
        numberTyposRef.current += 1;
        if (onTypo) onTypo();
      }
    },
    [strings, timeMs, onTypo]
  );

  const reset = useCallback(() => {
    setTargetSymbolCoordinates([0, 0]);
    setAccuracy(0);
    setCpm(0);
    setIsTimeOut(false);
    setIsPressedKey(false);
    numberTyposRef.current = 0;

    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);

    if (pressKeyTimerRef.current) {
      clearTimeout(pressKeyTimerRef.current);
      pressKeyTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    document.addEventListener('keydown', handleKeydown);
    return () => document.removeEventListener('keydown', handleKeydown);
  }, [handleKeydown]);

  return {
    accuracy,
    cpm,
    targetSymbolCoordinates,
    isPressedKey,
    reset,
  };
}

export default useTestingTracker;
