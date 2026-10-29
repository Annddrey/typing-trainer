import React, { forwardRef } from 'react';
import { StyledNavButton } from './styled';
import { VisuallyHiddenText } from '@/components/styled';

interface NavButtonProps {
  onClick: () => void;
  isOpen?: boolean;
  controlsId: string;
}

const NavButton = forwardRef<HTMLButtonElement, NavButtonProps>(
  ({ onClick, isOpen = false, controlsId }: NavButtonProps, ref) => {
    return (
      <StyledNavButton
        type={'button'}
        ref={ref}
        onClick={onClick}
        $isOpen={isOpen}
        aria-expanded={isOpen}
        aria-controls={controlsId}
      >
        <VisuallyHiddenText>Меню навигации</VisuallyHiddenText>
      </StyledNavButton>
    );
  }
);

export default NavButton;
