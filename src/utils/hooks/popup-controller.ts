import { useCallback, useEffect, useState } from 'react';

function usePopupController(popup: HTMLDialogElement | null) {
  const [state, setState] = useState(false);

  const closeHandler = useCallback(() => {
    setState(false);
    if (document.activeElement instanceof HTMLElement)
      document.activeElement.blur();
  }, [setState]);

  useEffect(() => {
    if (state) {
      popup?.showModal();
    } else {
      popup?.close();
    }
  }, [state, popup]);

  useEffect(() => {
    popup?.addEventListener('close', closeHandler);
    return () => popup?.removeEventListener('close', closeHandler);
  }, [closeHandler, popup]);

  return [state, setState] as const;
}

export default usePopupController;
