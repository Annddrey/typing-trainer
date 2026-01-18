import { useCallback, useEffect, useRef, useState } from 'react';

type onComplete = () => void;

export const useTypingTracker = (text: string, onComplete: onComplete) => {
  const [unfulfilledText, setUnfulfilledText] = useState(text);
  const [completedText, setCompletedText] = useState('');
  const [isPressedKey, setIsPressedKey] = useState(false);
  const [cpm, setCpm] = useState<number | null>(null);
  const [start, setStart] = useState(0);
  const timeoutRef = useRef<number | null>(null);

  const statesRef = useRef({
    completedText,
    unfulfilledText,
    isPressedKey,
    cpm,
    start,
  });

  useEffect(() => {
    statesRef.current = {
      completedText,
      unfulfilledText,
      isPressedKey,
      cpm,
      start,
    };
  });

  const keydownHandler = useCallback(
    (evt: KeyboardEvent) => {
      if (evt.ctrlKey || evt.altKey || evt.metaKey) return;

      const current = statesRef.current;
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
          onComplete();
        }
      }
    },
    [onComplete]
  );

  const reset = useCallback(() => {
    setCompletedText('');
    setUnfulfilledText(text);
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
    keydownHandler,
    reset,
    isPressedKey,
    cpm,
  };
};
