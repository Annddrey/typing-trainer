import { useCallback, useEffect, useRef, useState } from 'react';
import { setDelayedState, setTimedState } from '@/utils/helpers';

type CompleteHandler = () => void;

function useTestingTracker(
  strings: string[],
  time: number,
  onComplete?: CompleteHandler
) {
  const [targetSymbolCoordinates, setTargetSymbolCoordinates] = useState([
    0, 0,
  ]);
  const [numErrors, setNumErrors] = useState(0);
  const [isTimeOut, setIsTimeOut] = useState(false);
  const [isPressedKey, setIsPressedKey] = useState(false);
  const typingTimerRef = useRef<ReturnType<typeof setTimeout>>(null);
  const pressKeyTimerRef = useRef<ReturnType<typeof setTimeout>>(null);

  useEffect(() => {
    setTargetSymbolCoordinates([0, 0]);
    setNumErrors(0);
    setIsTimeOut(false);
    setIsPressedKey(false);

    if (pressKeyTimerRef.current) {
      clearTimeout(pressKeyTimerRef.current);
      pressKeyTimerRef.current = null;
    }
  }, [strings]);

  const statesRef = useRef({
    targetSymbolCoordinates,
    numErrors,
    isTimeOut,
    isPressedKey,
  });

  useEffect(() => {
    statesRef.current = {
      targetSymbolCoordinates,
      numErrors,
      isTimeOut,
      isPressedKey,
    };
  });

  useEffect(() => {
    if (isTimeOut) {
      if (onComplete) onComplete();
    }
  }, [isTimeOut, onComplete]);

  const handleKeydown = useCallback(
    (evt: KeyboardEvent) => {
      const pressedKey = evt.key;
      const currentStates = statesRef.current;
      const strIndex = currentStates.targetSymbolCoordinates[0];
      const symbolIndex = currentStates.targetSymbolCoordinates[1];
      const currentStr = strings[strIndex];

      if (pressedKey === ' ') evt.preventDefault();

      if (evt.ctrlKey || evt.altKey || evt.metaKey) return;
      if (pressedKey.length !== 1 && pressedKey !== 'Enter') return;

      if (
        pressedKey === currentStr[symbolIndex] ||
        (pressedKey === 'Enter' && currentStr[symbolIndex] === '\n')
      ) {
        if (strIndex === 0 && symbolIndex === 0) {
          typingTimerRef.current = setDelayedState<boolean>(
            setIsTimeOut,
            true,
            time,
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
      }
    },
    [strings, time]
  );

  const reset = useCallback(() => {
    setTargetSymbolCoordinates([0, 0]);
    setNumErrors(0);
    setIsTimeOut(false);
    setIsPressedKey(false);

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

  return { targetSymbolCoordinates, isPressedKey, reset };
}

export default useTestingTracker;
