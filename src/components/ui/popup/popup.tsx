import React, { forwardRef } from 'react';
import CloseImg from '@/assets/close.svg';
import SVGButton from '@/components/ui/svg-button/svg-button';
import { CloseButtonWrapper, PopupBackground, StyledPopup } from './styled';

interface PopupProps {
  children: React.ReactNode;
  isActive?: boolean;
  ariaLabelledby?: string;
  closeButtonRef?: React.RefObject<HTMLButtonElement | null>;
  onClickClose?: () => void;
}

const Popup = forwardRef(function Popup(
  {
    children,
    isActive,
    ariaLabelledby,
    closeButtonRef,
    onClickClose,
  }: PopupProps,
  ref: React.Ref<HTMLDialogElement>
) {
  return (
    <PopupBackground aria-labelledby={ariaLabelledby} ref={ref}>
      <StyledPopup>
        <CloseButtonWrapper>
          {onClickClose && (
            <SVGButton
              ref={closeButtonRef}
              icon={CloseImg}
              ariaLabel="закрыть"
              onClick={onClickClose}
              disabled={!isActive}
            />
          )}
        </CloseButtonWrapper>
        {children}
      </StyledPopup>
    </PopupBackground>
  );
});

export default Popup;
