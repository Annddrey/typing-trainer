import { useCallback, useEffect, useRef, useState } from 'react';
import { setTimedState } from '@/utils/helpers';

interface TypingTrackerProps {
  text: string;
  isInputEnabled: boolean;
  onType: () => void;
  onComplete: (_result: ExerciseResault) => void;
}

function useTypingTracker({
  text,
  isInputEnabled,
  onType,
  onComplete,
}: TypingTrackerProps) {
  const [remainingText, setRemainingText] = useState(text);
  const [completedText, setCompletedText] = useState('');
  const [numberTypos, setNumberTypos] = useState(0);
  const [isPressedKey, setIsPressedKey] = useState(false);
  const [cpm, setCpm] = useState<number | null>(null);
  const [start, setStart] = useState(0);
  const pressKeyTimerRef = useRef<ReturnType<typeof setTimeout>>(null);

  useEffect(() => {
    setRemainingText(text);
    setCompletedText('');
    setNumberTypos(0);
    setCpm(null);
    setStart(0);

    if (pressKeyTimerRef.current) {
      clearTimeout(pressKeyTimerRef.current);
      pressKeyTimerRef.current = null;
    }
  }, [text]);

  const statesRef = useRef({
    isInputEnabled,
    completedText,
    remainingText,
    numberTypos,
    isPressedKey,
    cpm,
    start,
  });

  useEffect(() => {
    statesRef.current = {
      isInputEnabled,
      completedText,
      remainingText,
      numberTypos,
      isPressedKey,
      cpm,
      start,
    };
  });

  useEffect(() => {
    return () => {
      if (pressKeyTimerRef.current) {
        clearTimeout(pressKeyTimerRef.current);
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
      const pressedKey = evt.key;
      const expectedChar = current.remainingText[0];
      if (!current.isInputEnabled) return;

      if (pressedKey === ' ') evt.preventDefault();

      if (evt.ctrlKey || evt.altKey || evt.metaKey) return;

      if (pressedKey.length !== 1 && pressedKey !== 'Enter') return;

      if (
        pressedKey === expectedChar ||
        (expectedChar === '\n' && pressedKey === 'Enter')
      ) {
        pressKeyTimerRef.current = setTimedState(
          setIsPressedKey,
          true,
          false,
          500,
          pressKeyTimerRef.current
        );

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
          onComplete({ mistakes: current.numberTypos, speed: newCpm });
        }
      } else if (current.remainingText !== '' && current.completedText !== '') {
        setNumberTypos(current.numberTypos + 1);
        onType();
      } else if (current.remainingText !== '') {
        onType();
      }
    },
    [onComplete, onType]
  );

  const reset = useCallback(() => {
    setCompletedText('');
    setRemainingText(text);
    setNumberTypos(0);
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
    numberTypos,
    reset,
    isPressedKey,
    cpm,
  };
}

export default useTypingTracker;
