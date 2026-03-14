import React from 'react';
import { CompletedText, StyledTextField, TargetSymbol } from './styled';

interface TextFieldProps {
  completedText: string;
  remainingText: string;
  isCursorBlinks: boolean;
}

function TextField({
  completedText,
  remainingText,
  isCursorBlinks,
}: TextFieldProps) {
  const targetSymbol = remainingText[0];
  const remainingT = remainingText.slice(1);
  return (
    <StyledTextField>
      <CompletedText>{completedText}</CompletedText>
      <TargetSymbol>{targetSymbol}</TargetSymbol>
      {remainingT}
    </StyledTextField>
  );
}

export default TextField;
