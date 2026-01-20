import React from 'react';
import {
  CompletedText,
  StyledExerciseText,
  TextCursor,
  Text,
  UnfulfilledText,
  ErrorIndicator,
} from './styled';
import { VisuallyHiddenText } from '@/components/styled';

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
          <ErrorIndicator>
            <VisuallyHiddenText>Error</VisuallyHiddenText>
          </ErrorIndicator>
          <TextCursor $isBlink={!isTextInput} />
        </CompletedText>

        <UnfulfilledText>{unfulfilledText}</UnfulfilledText>
      </Text>
    </StyledExerciseText>
  );
}

export default ExerciseText;
