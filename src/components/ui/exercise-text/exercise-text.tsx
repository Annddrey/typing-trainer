import React from 'react';
import {
  CompletedText,
  StyledExerciseText,
  TextCursor,
  Text,
  UnfulfilledText,
  UnfulfilledFirstSymbol,
  ErrorHighlight,
} from './styled';

interface ExerciseTextProps {
  completedText: string;
  unfulfilledText: string;
  isTextInput: boolean;
}

function ExerciseText({
  completedText,
  unfulfilledText,
  isTextInput,
}: ExerciseTextProps) {
  const unfulfilledFirstSymbol = unfulfilledText[0];
  const remainingText = unfulfilledText.slice(1);

  return (
    <StyledExerciseText>
      <Text>
        <CompletedText>
          {completedText}
          <TextCursor $isBlink={!isTextInput} />
        </CompletedText>
        <UnfulfilledFirstSymbol>
          {unfulfilledFirstSymbol}
          <ErrorHighlight></ErrorHighlight>
        </UnfulfilledFirstSymbol>
        <UnfulfilledText>{remainingText}</UnfulfilledText>
      </Text>
    </StyledExerciseText>
  );
}

export default ExerciseText;
