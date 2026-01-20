import { useEffect, useState } from 'react';

export const usePopupManagement = (resultPopup: HTMLDialogElement | null) => {
  const [isActivePopup, setPupupState] = useState(false);

  useEffect(() => {
    if (isActivePopup) {
      resultPopup?.showModal();
    } else {
      resultPopup?.close();
    }
  }, [isActivePopup, resultPopup]);

  return { isActivePopup, setPupupState };
};
