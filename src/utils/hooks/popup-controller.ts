import { useEffect, useState } from 'react';

interface PopupControllerProps {
  popup: HTMLDialogElement | null;
  onDownEsc?: () => void;
}

function usePopupController({ popup, onDownEsc }: PopupControllerProps) {
  const [state, setState] = useState(false);

  useEffect(() => {
    if (state) {
      popup?.showModal();
    } else {
      popup?.close();
    }
  }, [state, popup]);

  useEffect(() => {
    const handleEsc = () => {
      onDownEsc?.();
      setState(false);
    };
    popup?.addEventListener('cancel', handleEsc);
    return () => popup?.removeEventListener('cancel', handleEsc);
  }, [popup, onDownEsc]);

  return [state, setState] as const;
}

export default usePopupController;
