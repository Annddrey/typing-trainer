import { useCallback, useEffect, useRef, useState } from 'react';

type onComplete = () => void;

export const useTypingTracker = (text: string, onComplete: onComplete) => {
  const [completedText, setCompletedText] = useState('');
  const [unfulfilledText, setUnfulfilledText] = useState(text);
  const [isPressedKey, setIsPressedKey] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  const statesRef = useRef({
    completedText,
    unfulfilledText,
    isPressedKey,
  });

  useEffect(() => {
    statesRef.current = {
      completedText,
      unfulfilledText,
      isPressedKey,
    };
  });

  const keydownHandler = useCallback(
    (evt: KeyboardEvent) => {
      if (evt.ctrlKey || evt.altKey || evt.metaKey) return;

      setIsPressedKey(true);

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = window.setTimeout(() => {
        setIsPressedKey(false);
      }, 500);

      const current = statesRef.current;
      const pressedKey = evt.key;
      const expectedChar = current.unfulfilledText[0];
      if (pressedKey === expectedChar) {
        const newCompleted = current.completedText + expectedChar;
        const newUnfulfilled = current.unfulfilledText.slice(1);
        setCompletedText(newCompleted);
        setUnfulfilledText(newUnfulfilled);
        if (newUnfulfilled === '') onComplete();
      }
    },
    [onComplete]
  );

  const reset = useCallback(() => {
    setCompletedText('');
    setUnfulfilledText(text);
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
  };
};
