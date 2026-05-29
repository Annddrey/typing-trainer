import { useCallback, useEffect, useRef, useState } from 'react';
import { setTimedState } from '../helpers';

function useAlert() {
  const [isAlert, setAlert] = useState(false);
  const [alertText, setAlerText] = useState('');
  const [isErrorAlert, setIsErrorAlert] = useState(false);

  const alertTimerRef = useRef<ReturnType<typeof setTimeout>>(null);

  useEffect(() => {
    return () => {
      if (alertTimerRef.current) clearTimeout(alertTimerRef.current);
    };
  }, []);

  const handleSetAlert = useCallback(
    (text: string, delayMs: number, isError: boolean = false) => {
      setAlerText(text);
      setIsErrorAlert(isError);
      alertTimerRef.current = setTimedState(
        setAlert,
        true,
        false,
        delayMs,
        alertTimerRef.current
      );
    },
    []
  );

  return {
    isAlert,
    alertText,
    isErrorAlert,
    handleSetAlert,
  };
}

export default useAlert;
