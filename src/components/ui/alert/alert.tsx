import React from 'react';
import { StyledAlert } from './styled';

interface AlertProps {
  children?: React.ReactNode;
  isError?: boolean;
  isOff?: boolean;
  role?: React.AriaRole;
}

function Alert({ role, children, isError = false, isOff = false }: AlertProps) {
  return (
    <StyledAlert role={role} $isOff={isOff} $isError={isError}>
      {children}
    </StyledAlert>
  );
}

export default Alert;
