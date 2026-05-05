import { useCallback, useEffect, useRef, useState } from 'react';
import { setDelayedState, setTimedState } from '@/utils/helpers';

interface TestingTrackerProps {
  words: string[];
  timeMs: number;
  layoutId: number;
  isInputEnabled: boolean;
  onTypo?: () => void;
  onComplete?: (_result: TestResult) => void;
}

function useTestingTracker({
  words,
  timeMs,
  layoutId,
  isInputEnabled,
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
  }, [words]);

  const statesRef = useRef({
    isInputEnabled,
    targetSymbolCoordinates,
    accuracy,
    isTimeOut,
    isPressedKey,
  });

  useEffect(() => {
    statesRef.current = {
      isInputEnabled,
      targetSymbolCoordinates,
      accuracy,
      isTimeOut,
      isPressedKey,
    };
  });

  useEffect(() => {
    const currentStates = statesRef.current;
    const [wordIndex, symbolIndex] = currentStates.targetSymbolCoordinates;

    let typedCount = 0;
    for (const [i, str] of words.entries()) {
      if (i < wordIndex) typedCount += str.length;
      else if (i === wordIndex) {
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
  }, [isTimeOut, onComplete, words, timeMs, layoutId]);

  const handleKeydown = useCallback(
    (evt: KeyboardEvent) => {
      const pressedKey = evt.key;
      const currentStates = statesRef.current;

      if (!currentStates.isInputEnabled) return;

      const [wordIndex, symbolIndex] = currentStates.targetSymbolCoordinates;
      const currentWord = words[wordIndex];

      if (pressedKey === ' ') evt.preventDefault();

      if (evt.ctrlKey || evt.altKey || evt.metaKey) return;
      if (pressedKey.length !== 1 && pressedKey !== 'Enter') return;

      const isCorrectKey =
        pressedKey === currentWord[symbolIndex] ||
        (pressedKey === 'Enter' && currentWord[symbolIndex] === '\n');

      if (isCorrectKey) {
        if (wordIndex === 0 && symbolIndex === 0) {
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
          false,
          500,
          pressKeyTimerRef.current
        );

        if (!currentStates.isTimeOut) {
          const nextSymbolIndex = symbolIndex + 1;

          if (nextSymbolIndex < currentWord.length) {
            setTargetSymbolCoordinates((prev) => [prev[0], nextSymbolIndex]);
          } else if (wordIndex + 1 < words.length) {
            setTargetSymbolCoordinates([wordIndex + 1, 0]);
          }
        }
      } else if (!(wordIndex === 0 && symbolIndex === 0)) {
        numberTyposRef.current += 1;
        if (onTypo) onTypo();
      } else {
        if (onTypo) onTypo();
      }
    },
    [words, timeMs, onTypo]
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
