import React from 'react';
import {
  CompletedText,
  StyledExerciseText,
  TextCursor,
  Text,
  UnfulfilledText,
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
  return (
    <StyledExerciseText>
      <Text>
        <CompletedText>
          {completedText}
          <TextCursor $isBlink={!isTextInput} />
        </CompletedText>

        <UnfulfilledText>{unfulfilledText}</UnfulfilledText>
      </Text>
    </StyledExerciseText>
  );
}

export default ExerciseText;
