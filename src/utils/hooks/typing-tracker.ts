import { useCallback, useEffect, useRef, useState } from 'react';
import {
  setDelayedState,
  setTimedState,
  typingAccuracy,
} from '@/utils/helpers';

interface TypingTrackerProps {
  text: string;
  timeMs?: number;
  isInputEnabled: boolean;
  onType: () => void;
  onComplete: (_result: TypingResult) => void;
  isTest?: boolean;
}

function useTypingTracker({
  text,
  timeMs,
  isInputEnabled,
  onType,
  onComplete,
}: TypingTrackerProps) {
  const [isTimeOut, setIsTimeOut] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [accuracy, setAccuracy] = useState(0);
  const [remainingText, setRemainingText] = useState(text);
  const [completedText, setCompletedText] = useState('');
  const [numberTypos, setNumberTypos] = useState(0);
  const [isPressedKey, setIsPressedKey] = useState(false);
  const [cpm, setCpm] = useState<number | null>(null);
  const [error, setError] = useState('');
  const startTimeRef = useRef<number>(0);
  const typingTimerRef = useRef<ReturnType<typeof setTimeout>>(null);
  const pressKeyTimerRef = useRef<ReturnType<typeof setTimeout>>(null);
  const errorTimerRef = useRef<ReturnType<typeof setTimeout>>(null);

  useEffect(() => {
    setIsCompleted(false);
    setRemainingText(text);
    setCompletedText('');
    setNumberTypos(0);
    setCpm(null);
    setAccuracy(0);
    setIsTimeOut(false);
    startTimeRef.current = 0;

    if (pressKeyTimerRef.current !== null) {
      clearTimeout(pressKeyTimerRef.current);
      pressKeyTimerRef.current = null;
    }
    if (typingTimerRef.current !== null) {
      clearTimeout(typingTimerRef.current);
      typingTimerRef.current = null;
    }
  }, [text]);

  const statesRef = useRef({
    isCompleted,
    isInputEnabled,
    completedText,
    remainingText,
    numberTypos,
    accuracy,
    isTimeOut,
    isPressedKey,
    cpm,
  });

  useEffect(() => {
    statesRef.current = {
      isCompleted,
      isInputEnabled,
      completedText,
      remainingText,
      numberTypos,
      accuracy,
      isTimeOut,
      isPressedKey,
      cpm,
    };
  });

  useEffect(() => {
    const accuracy = typingAccuracy(completedText.length, numberTypos);
    setAccuracy(accuracy);

    if (isTimeOut && !isCompleted && timeMs) {
      const newCpm = Math.round((completedText.length / timeMs) * 60000);

      setCpm(newCpm);
      onComplete({ mistakes: numberTypos, speed: newCpm, accuracy });
      setIsCompleted(true);
    }
  }, [
    completedText.length,
    isCompleted,
    isTimeOut,
    numberTypos,
    onComplete,
    timeMs,
  ]);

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
      const isCapsLock = evt.getModifierState('CapsLock');
      const current = statesRef.current;
      const pressedKey = evt.key;
      const expectedChar = current.remainingText[0];

      if (!current.isInputEnabled) return;

      if (pressedKey === ' ') evt.preventDefault();

      if (evt.ctrlKey || evt.altKey || evt.metaKey) return;

      if (pressedKey.length !== 1) return;

      if (pressedKey === expectedChar) {
        if (isCapsLock) {
          errorTimerRef.current = setTimedState<string>(
            setError,
            'Похоже, у вас включён CapsLock',
            '',
            10000,
            errorTimerRef.current
          );
          return;
        }

        if (current.completedText === '') {
          startTimeRef.current = evt.timeStamp;
          if (timeMs) {
            typingTimerRef.current = setDelayedState<boolean>(
              setIsTimeOut,
              true,
              timeMs - (performance.now() - startTimeRef.current),
              typingTimerRef.current
            );
          }
        }

        if (timeMs && evt.timeStamp - startTimeRef.current >= timeMs) return;

        pressKeyTimerRef.current = setTimedState(
          setIsPressedKey,
          true,
          false,
          500,
          pressKeyTimerRef.current
        );

        const newCompleted = current.completedText + expectedChar;
        const newRemainingText = current.remainingText.slice(1);
        setCompletedText(newCompleted);
        setRemainingText(newRemainingText);

        if (newRemainingText === '') {
          setIsCompleted(true);
          const end = evt.timeStamp;
          const seconds = (end - startTimeRef.current) / 1000;
          const newCpm = Math.round((newCompleted.length / seconds) * 60);
          setCpm(newCpm);
          onComplete({
            mistakes: current.numberTypos,
            speed: newCpm,
            accuracy: typingAccuracy(newCompleted.length, current.numberTypos),
          });
        }
      } else if (current.remainingText !== '' && current.completedText !== '') {
        if (timeMs && evt.timeStamp - startTimeRef.current >= timeMs) return;
        setNumberTypos(current.numberTypos + 1);
        onType();
      } else if (current.remainingText !== '') {
        onType();
      }
    },
    [onComplete, onType, timeMs]
  );

  const reset = useCallback(() => {
    setIsCompleted(false);
    setCompletedText('');
    setRemainingText(text);
    setIsTimeOut(false);
    setAccuracy(0);
    setNumberTypos(0);
    setCpm(null);
    startTimeRef.current = 0;

    if (typingTimerRef.current) {
      clearTimeout(typingTimerRef.current);
      typingTimerRef.current = null;
    }

    if (pressKeyTimerRef.current) {
      clearTimeout(pressKeyTimerRef.current);
      pressKeyTimerRef.current = null;
    }
  }, [text]);

  useEffect(() => {
    if (!isCompleted) return;
    const temporarilyBlockSpaceOnResultsOpen = (evt: KeyboardEvent) => {
      if (evt.key === ' ') {
        evt.preventDefault();
      }
    };

    document.addEventListener('keydown', temporarilyBlockSpaceOnResultsOpen);

    const timerId = setTimeout(() => {
      document.removeEventListener(
        'keydown',
        temporarilyBlockSpaceOnResultsOpen
      );
    }, 500);

    return () => {
      clearTimeout(timerId);
      document.removeEventListener(
        'keydown',
        temporarilyBlockSpaceOnResultsOpen
      );
    };
  }, [isCompleted]);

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
    accuracy,
    error,
  };
}

export default useTypingTracker;
