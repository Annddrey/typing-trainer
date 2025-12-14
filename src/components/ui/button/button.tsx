import React from 'react';
import ButtonArrowImg from '@/assets/arrow-button.svg';
import { StyledButton, SpanForArrow } from './stylded';

interface Props {
  isWithArrow: boolean;
  to: string;
  children?: React.ReactNode;
}

function Button({ isWithArrow = false, to, children }: Props) {
  return (
    <StyledButton to={to}>
      {children}
      {isWithArrow ? (
        <SpanForArrow>
          <ButtonArrowImg />
        </SpanForArrow>
      ) : (
        ''
      )}
    </StyledButton>
  );
}

export default Button;
