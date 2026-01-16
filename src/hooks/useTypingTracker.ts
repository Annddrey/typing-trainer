import React, { useCallback, useEffect, useRef, useState } from 'react';

type onComplete = () => void;

export const useTypingTracker = (text: string, onComplete: onComplete) => {
  const [completedText, setCompletedText] = useState('');
  const [unfulfilledText, setUnfulfilledText] = useState(text);

  const statesRef = useRef({
    completedText,
    unfulfilledText,
  });

  useEffect(() => {
    statesRef.current = {
      completedText,
      unfulfilledText,
    };
  });

  const keydownHandler = useCallback(
    (evt: KeyboardEvent) => {
      if (evt.ctrlKey || evt.altKey || evt.metaKey) return;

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
  };
};
