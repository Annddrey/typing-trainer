import { useCallback, useEffect, useState } from 'react';

function usePopupController(
  popup: HTMLDialogElement | null,
  setIsInputEnabled?: React.Dispatch<React.SetStateAction<boolean>>,
  onOff?: () => void
) {
  const [state, setState] = useState(false);

  const closeHandler = useCallback(() => {
    setState(false);
    if (setIsInputEnabled) setIsInputEnabled(true);
    if (onOff) onOff();
  }, [setState, setIsInputEnabled, onOff]);

  useEffect(() => {
    if (state) {
      popup?.showModal();
      if (setIsInputEnabled) setIsInputEnabled(false);
    } else {
      popup?.close();
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
    }
  }, [state, popup, setIsInputEnabled]);

  useEffect(() => {
    popup?.addEventListener('close', closeHandler);
    return () => popup?.removeEventListener('close', closeHandler);
  }, [closeHandler, popup]);

  return [state, setState] as const;
}

export default usePopupController;
