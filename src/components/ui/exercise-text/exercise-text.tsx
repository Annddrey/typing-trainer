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
}

function ExerciseText({ completedText, unfulfilledText }: ExerciseTextProps) {
  return (
    <StyledExerciseText>
      <Text>
        <CompletedText>
          {completedText}
          <TextCursor />
        </CompletedText>

        <UnfulfilledText>{unfulfilledText}</UnfulfilledText>
      </Text>
    </StyledExerciseText>
  );
}

export default ExerciseText;
