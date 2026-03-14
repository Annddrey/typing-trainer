import { useCallback, useEffect, useRef, useState } from 'react';

type ErrorHandler = () => void;
type CompleteHandler = (_mistakes: number, _cpm: number) => void;

function useTypingTracker(
  text: string,
  isInputEnabled: boolean,
  errorHandler: ErrorHandler,
  onComplete: CompleteHandler
) {
  const [remainingText, setRemainingText] = useState(text);
  const [completedText, setCompletedText] = useState('');
  const [errorCount, setNumberErrors] = useState(0);
  const [isPressedKey, setIsPressedKey] = useState(false);
  const [cpm, setCpm] = useState<number | null>(null);
  const [start, setStart] = useState(0);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    setRemainingText(text);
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
    remainingText,
    errorCount,
    isPressedKey,
    cpm,
    start,
  });

  useEffect(() => {
    statesRef.current = {
      isInputEnabled,
      completedText,
      remainingText,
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
      const expectedChar = current.remainingText[0];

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
        const newRemainingText = current.remainingText.slice(1);
        setCompletedText(newCompleted);
        setRemainingText(newRemainingText);

        if (newRemainingText === '') {
          const end = performance.now();
          const seconds = (end - current.start) / 1000;
          const newCpm = Math.round((newCompleted.length / seconds) * 60);
          setCpm(newCpm);
          onComplete(current.errorCount, newCpm);
        }
      } else if (current.remainingText !== '' && current.completedText !== '') {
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
    setRemainingText(text);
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
    remainingText,
    errorCount,
    reset,
    isPressedKey,
    cpm,
  };
}

export default useTypingTracker;
