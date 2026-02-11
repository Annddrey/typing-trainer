import { useCallback, useEffect, useState } from 'react';

function usePopupController(
  popup: HTMLDialogElement | null,
  onOpenPopup?: () => void,
  onOff?: () => void
) {
  const [state, setState] = useState(false);

  const closeHandler = useCallback(() => {
    setState(false);
    if (onOff) onOff();
    if (document.activeElement instanceof HTMLElement)
      document.activeElement.blur();
  }, [setState, onOff]);

  useEffect(() => {
    if (state) {
      popup?.showModal();
      if (onOpenPopup) onOpenPopup();
    } else {
      popup?.close();
    }
  }, [state, popup, onOpenPopup]);

  useEffect(() => {
    popup?.addEventListener('close', closeHandler);
    return () => popup?.removeEventListener('close', closeHandler);
  }, [closeHandler, popup]);

  return [state, setState] as const;
}

export default usePopupController;
