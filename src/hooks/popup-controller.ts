import { useCallback, useEffect, useState } from 'react';

export const usePopupController = (popup: HTMLDialogElement | null) => {
  const [state, setState] = useState(false);

  const closeHandler = useCallback(() => {
    setState(false);
  }, [setState]);

  useEffect(() => {
    if (state) {
      popup?.showModal();
    } else {
      popup?.close();
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
    }
  }, [state, popup]);

  useEffect(() => {
    popup?.addEventListener('close', closeHandler);

    return () => popup?.removeEventListener('close', closeHandler);
  }, [closeHandler, popup]);

  return [state, setState] as const;
};
