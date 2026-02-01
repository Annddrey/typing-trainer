import { useCallback, useEffect, useRef, useState } from 'react';

type ErrorHandler = () => void;
type CompleteHandler = (_mistakes: number, _cpm: number) => void;

function useTypingTracker(
  text: string,
  isInputEnabled: boolean,
  errorHandler: ErrorHandler,
  onComplete: CompleteHandler
) {
  const [unfulfilledText, setUnfulfilledText] = useState(text);
  const [completedText, setCompletedText] = useState('');
  const [errorCount, setNumberErrors] = useState(0);
  const [isPressedKey, setIsPressedKey] = useState(false);
  const [cpm, setCpm] = useState<number | null>(null);
  const [start, setStart] = useState(0);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    setUnfulfilledText(text);
    setCompletedText('');
    setNumberErrors(0);
    setCpm(null);
    setStart(0);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, [text]);

  const statesRef = useRef({
    isInputEnabled,
    completedText,
    unfulfilledText,
    errorCount,
    isPressedKey,
    cpm,
    start,
  });

  useEffect(() => {
    statesRef.current = {
      isInputEnabled,
      completedText,
      unfulfilledText,
      errorCount,
      isPressedKey,
      cpm,
      start,
    };
  });

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleCaptureKeydown = (evt: KeyboardEvent) => {
      if (evt.key === '/' || evt.key === "'") evt.preventDefault();
    };

    document.addEventListener('keydown', handleCaptureKeydown, true);

    return () => {
      document.removeEventListener('keydown', handleCaptureKeydown, true);
    };
  }, []);

  const keydownHandler = useCallback(
    (evt: KeyboardEvent) => {
      const current = statesRef.current;
      if (!current.isInputEnabled) return;
      if (evt.ctrlKey || evt.altKey || evt.metaKey) return;

      if (evt.key.length !== 1) return;

      const pressedKey = evt.key;
      const expectedChar = current.unfulfilledText[0];

      if (pressedKey === expectedChar) {
        setIsPressedKey(true);

        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = window.setTimeout(() => {
          setIsPressedKey(false);
        }, 500);

        if (current.completedText === '') {
          setStart(performance.now());
        }

        const newCompleted = current.completedText + expectedChar;
        const newUnfulfilled = current.unfulfilledText.slice(1);
        setCompletedText(newCompleted);
        setUnfulfilledText(newUnfulfilled);

        if (newUnfulfilled === '') {
          const end = performance.now();
          const seconds = (end - current.start) / 1000;
          const newCpm = Math.round((newCompleted.length / seconds) * 60);
          setCpm(newCpm);
          onComplete(current.errorCount, newCpm);
        }
      } else if (
        current.unfulfilledText !== '' &&
        current.completedText !== ''
      ) {
        setNumberErrors(current.errorCount + 1);
        errorHandler();
      } else {
        errorHandler();
      }
    },
    [onComplete, errorHandler]
  );

  const reset = useCallback(() => {
    setCompletedText('');
    setUnfulfilledText(text);
    setNumberErrors(0);
    setCpm(null);
  }, [text]);

  useEffect(() => {
    document.addEventListener('keydown', keydownHandler);
    return () => {
      document.removeEventListener('keydown', keydownHandler);
    };
  }, [keydownHandler]);

  return {
    completedText,
    unfulfilledText,
    errorCount,
    reset,
    isPressedKey,
    cpm,
  };
}

export default useTypingTracker;
