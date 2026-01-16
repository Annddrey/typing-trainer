import React from 'react';
import CloseImg from '@/assets/close.svg';
import SVGButton from '@/components/ui/svg-button/svg-button';
import { CloseButtonWrapper, PopupBackground, StyledPopup } from './styled';

interface PopupProps {
  children: React.ReactNode;
  isActive: boolean;
  onClickClose: () => void;
}

function Popup({ children, isActive, onClickClose }: PopupProps) {
  return (
    <PopupBackground $isActive={isActive} role="dialog" aria-modal={isActive}>
      <StyledPopup>
        <CloseButtonWrapper>
          <SVGButton
            icon={CloseImg}
            ariaLabel="закрыть"
            onClick={onClickClose}
            disabled={!isActive}
          />
        </CloseButtonWrapper>
        {children}
      </StyledPopup>
    </PopupBackground>
  );
}

export default Popup;
